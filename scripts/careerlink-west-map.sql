-- https://pacareerlinkphl.org/contact-us/ lists West at Suite 101.
-- The US Census Geocoder matched the following public street address.
-- This is an approximate street pin, not a verified building entrance.
-- https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=5548%20Chestnut%20St%2C%20Philadelphia%2C%20PA%2019139&benchmark=Public_AR_Current&format=json
update public.resources
set latitude = 39.959277, longitude = -75.232137
where id = 'bd3c1f9c-381a-4f19-98e1-b2e7827be69b'
  and name = 'PA CareerLink West'
  and address = '5548 Chestnut Street, Suite 101, Philadelphia, PA 19139'
  and is_published and latitude is null and longitude is null
returning name, latitude, longitude;
