-- Apply after content review. Only replace these exact obsolete URLs.
-- The Horizon House service page returned 404. Its organization homepage responded.
-- Diversified Community Services failed certificate validation with and without www.
-- Keep phone/address available and leave verification dates unchanged.
begin;
update public.resources set website='https://www.hhinc.org/'
where id='9fd8140b-896f-475b-8c35-24d262c12e48'
  and website='https://www.hhinc.org/behavioral-health-services/employment-and-education-services/';
update public.resources set website=null
where id='c608e6a9-f83d-4322-b2ad-f4730a454330' and website='www.dcsphila.org';
commit;
