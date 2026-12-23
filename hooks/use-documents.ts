import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useState } from 'react';

import { supabase } from '@/lib/supabase';

export type DocumentCategory =
  | 'ID'
  | 'Certification'
  | 'Medical'
  | 'Legal'
  | 'Employment'
  | 'Housing'
  | 'Other';

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  'ID',
  'Certification',
  'Medical',
  'Legal',
  'Employment',
  'Housing',
  'Other',
];

export const CATEGORY_ICONS: Record<DocumentCategory, string> = {
  ID: 'person.text.rectangle',
  Certification: 'checkmark.seal.fill',
  Medical: 'heart.fill',
  Legal: 'doc.text.fill',
  Employment: 'building.2.fill',
  Housing: 'house.fill',
  Other: 'doc.fill',
};

export const CATEGORY_COLORS: Record<DocumentCategory, string> = {
  ID: '#3498DB',
  Certification: '#2E8540',
  Medical: '#E91E63',
  Legal: '#9B59B6',
  Employment: '#F39C12',
  Housing: '#E74C3C',
  Other: '#95A5A6',
};

export interface UserDocument {
  id: string;
  user_id: string;
  name: string;
  category: DocumentCategory;
  storage_path: string;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

const BUCKET = 'documents';

export function useDocuments(userId: string | null) {
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [isLoading, setIsLoading] = useState(!!userId);
  const [isUploading, setIsUploading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!userId) {
      setDocuments([]);
      setLoadError(null);
      return;
    }
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('user_documents')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error || !data) {
        // Never show "No documents yet" for a failed fetch — a user whose ID
        // photos are stored here must not be told their documents are gone.
        setLoadError(error?.message ?? 'Could not load documents');
      } else {
        setDocuments(data as UserDocument[]);
        setLoadError(null);
      }
    } catch (err: any) {
      setLoadError(err?.message ?? 'Could not load documents');
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  const uploadDocument = useCallback(
    async (args: {
      uri: string;
      name: string;
      category: DocumentCategory;
      notes?: string;
    }) => {
      if (!userId) throw new Error('Not signed in');
      setIsUploading(true);
      try {
        // Read the file
        const response = await fetch(args.uri);
        const arrayBuffer = await response.arrayBuffer();

        // Infer extension
        const ext = args.uri.split('.').pop()?.toLowerCase() || 'jpg';
        const contentType = ext === 'png' ? 'image/png' : 'image/jpeg';
        const storagePath = `${userId}/${Date.now()}.${ext}`;

        // Upload to storage
        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(storagePath, arrayBuffer, { contentType, upsert: false });
        if (uploadError) throw uploadError;

        // Save row in user_documents
        const { error: insertError } = await supabase.from('user_documents').insert({
          user_id: userId,
          name: args.name,
          category: args.category,
          storage_path: storagePath,
          notes: args.notes || null,
        });
        if (insertError) {
          // Roll back the uploaded file if metadata insert fails
          await supabase.storage.from(BUCKET).remove([storagePath]);
          throw insertError;
        }

        await load();
      } finally {
        setIsUploading(false);
      }
    },
    [userId, load],
  );

  const deleteDocument = useCallback(
    async (doc: UserDocument) => {
      // Delete the file FIRST and verify it worked. Deleting the metadata row
      // unconditionally would strand the image in the bucket forever with no
      // UI able to reach it — while telling the user it was permanently deleted.
      const { error: storageError } = await supabase.storage
        .from(BUCKET)
        .remove([doc.storage_path]);
      if (storageError) throw storageError;
      const { data: removed, error: rowError } = await supabase
        .from('user_documents')
        .delete()
        .eq('id', doc.id).select('id');
      if (rowError) throw rowError;
      if (!removed?.length) throw new Error('The document could not be removed. Please reload and try again.');
      setDocuments((prev) => prev.filter((d) => d.id !== doc.id));
    },
    [],
  );

  const updateDocument = useCallback(
    async (
      id: string,
      updates: { name?: string; category?: DocumentCategory; notes?: string | null },
    ) => {
      const { data: changed, error } = await supabase
        .from('user_documents')
        .update(updates)
        .eq('id', id).select('id');
      if (error) throw error;
      if (!changed?.length) throw new Error('The document could not be updated. Please reload and try again.');
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? { ...d, ...updates } as UserDocument : d)),
      );
    },
    [],
  );

  const getSignedUrl = useCallback(async (storagePath: string): Promise<string | null> => {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(storagePath, 60 * 60); // 1 hour
    if (error || !data) return null;
    return data.signedUrl;
  }, []);

  return {
    documents,
    isLoading,
    isUploading,
    loadError,
    reload: load,
    uploadDocument,
    deleteDocument,
    updateDocument,
    getSignedUrl,
  };
}

// Helpers for picking images
export async function pickFromLibrary(): Promise<string | null> {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') return null;
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.8,
  });
  if (result.canceled || !result.assets?.length) return null;
  return result.assets[0].uri;
}

export async function takePhoto(): Promise<string | null> {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') return null;
  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    quality: 0.8,
  });
  if (result.canceled || !result.assets?.length) return null;
  return result.assets[0].uri;
}
