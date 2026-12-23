-- Only update published records that still have their exact prior website.
-- Leave service verification dates, phone numbers, and addresses unchanged.
-- GPCA lists both Dixon House and Houston Center on its contact page.
-- Mady's Hands linked to a different pantry. Keep its offline contact details.
begin;
update public.resources as r
set website = fixes.replacement
from (values
  -- ACHIEVEability
  ('518d3aa4-f3da-4872-a7f0-c42019f728e4', 'achieveability.org/aboutus', 'https://achieveability.org/aboutusoverview'),
  -- Action Wellness
  ('db5fd561-504f-41f1-a4e2-d369a25105f0', 'www.actionwellness.org', 'https://www.actionwellness.org/'),
  -- Bridge House Transitional Housing
  ('dfcf3544-3615-463f-8950-f71c91531313', 'https://www.findhelp.org/methodist-services--philadelphia-pa--bridge-house-transitional-housing/4957206332047360?postal=19019', 'https://mshn.org/service/housing/'),
  -- Broad Street Love
  ('a13cb7f6-a0b5-4e05-af10-5f1c7c8d1411', 'broadstreetlove.org', 'https://broadstreetlove.org/'),
  -- Brown Reentry Consulting
  ('dcb227ad-579c-439d-9f94-cecfd566e977', 'brownreentryconsulting.org/', 'https://www.brownreentryconsulting.org/'),
  -- Catholic Social Services
  ('34de324f-44ae-4343-8088-ac61fc56a10d', 'cssphiladelphia.org', 'https://ccphila.org/'),
  -- Catholic Social Services: Northeast
  ('cbf4d7e3-5da7-420f-88c9-b26b6630a630', 'cssphiladelphia.org', 'https://ccphila.org/'),
  -- City Fitness
  ('d15ca3ab-2141-4417-a337-d3f8f9bf683c', 'https://cityfitnessphilly.com/logan-square/', 'https://cityfitness.com/logan-square'),
  -- City Fitness
  ('f1638c4d-acfc-4c36-ba9f-c09ea1838a68', 'https://cityfitnessphilly.com/fairmount-club/', 'https://cityfitness.com/fairmount-club'),
  -- Community Behavioral Health
  ('154eecd6-13a8-4756-b9ca-0e11efa037ba', 'cbhphilly.org/contact-list/', 'https://cbhphilly.org/contact-list/'),
  -- Community College of Philadelphia
  ('74acf044-f84a-4bef-b01b-d7a07ba9aa89', 'ccp.edu', 'https://www.ccp.edu/'),
  -- Community Integrated Services
  ('cd0847bd-f5c9-461f-845c-35b7172e7bbc', 'cisworks.org/', 'https://cisworks.org/'),
  -- Community Legal Services
  ('6336e154-9af1-4d01-baac-833d341aaa4b', 'clsphila.org/', 'https://clsphila.org/'),
  -- Community Legal Services
  ('b73126e3-c236-428d-8438-80beb05dff4a', 'clsphila.org/', 'https://clsphila.org/'),
  -- Delaware County Family Service Center
  ('0ce4c4b5-080d-4e93-92c3-ac5b4cc2d8e3', 'cssphiladelphia.org', 'https://ccphila.org/'),
  -- Department of Behavioral Health and Intellectual Disability Services
  ('e76c6714-02a8-457e-b1dc-826a4e581cd6', 'dbhids.org', 'https://dbhids.org/'),
  -- Diversified Community Services
  ('c608e6a9-f83d-4322-b2ad-f4730a454330', 'www.dcsphila.org', 'https://www.gpca-phila.org/contact-us'),
  -- Down North Pizza
  ('5b1d84be-e03d-466d-83aa-c8ab1a9a75da', 'downnorthpizza.com', 'https://www.downnorthpizza.com/'),
  -- Face To Face
  ('5e503361-b91d-4330-b816-0a418983b8a5', 'facetofacegermantown.org/', 'https://facetofacegermantown.org/'),
  -- First Step Staffing Philadelphia
  ('7f24b57a-836f-49ee-8acf-17107a36c476', 'www.firststepstaffing.com', 'https://www.firststepstaffing.com/'),
  -- H.E.L.P. Philadelphia
  ('ae86bc24-97ff-4b50-b1dc-4f79c597c094', 'https://phdcphila.org/', 'https://helpdevco.org/projects/help-philadelphia-i-ii-reimagined/'),
  -- Horizon House Supported Employment Services
  ('9fd8140b-896f-475b-8c35-24d262c12e48', 'https://www.hhinc.org/behavioral-health-services/employment-and-education-services/', 'https://www.hhinc.org/'),
  -- I'm FREE -Females Reentering Empowering Each Other
  ('e9ed452b-0b92-4bf1-b2ac-21c9ed0a6b6b', 'www.imfreeonline.org', 'https://www.imfreeonline.org/'),
  -- IMPACT Services Corporation
  ('66525b6c-e45d-47d8-ba5a-6d8514bcdcaf', 'www.impactservices.org', 'https://www.impactservices.org/'),
  -- Lifeline Phone Service
  ('75e295f1-7174-4baf-92d0-e72b713da41f', 'https://www.lifelinesupport.org/get-started/', 'https://www.lifelinesupport.org/about-lifeline/'),
  -- Lutheran Settlement House
  ('243eac85-78e8-45f0-b301-52e866051db1', 'lutheransettlement.org', 'https://lutheransettlement.org/'),
  -- Lutheran Settlement House
  ('74801571-2218-4a23-830d-740819f81150', 'lutheransettlement.org', 'https://lutheransettlement.org/'),
  -- Mady's Hands
  ('cb9a69fc-22c6-4e89-a7f2-931f346b02a0', 'https://www.7cups.com/local/us/pa/philadelphia/food/my-sistas-resou-7561221613', null),
  -- Mamie Nichols Center
  ('a967c89f-e06b-4945-b68e-21308f151d3d', 'https://gpca-phila.org', 'https://www.gpca-phila.org/contact-us'),
  -- Mazzoni Center – Bainbridge
  ('b624b9d5-f42a-47ca-99c5-53d96920b98c', 'mazzonicenter.org/about-us/contact-us', 'https://mazzonicenter.org/about-us/contact-us'),
  -- Mazzoni Center – Washington West
  ('b166d3ce-19c9-4701-8d9f-0e3c7013a25b', 'mazzonicenter.org/about-us/contact-us', 'https://mazzonicenter.org/about-us/contact-us'),
  -- Office of Homeless Services
  ('bcfe83df-3350-4556-852b-384f51549f85', 'phila.gov/departments/office-of-homeless-services/', 'https://www.phila.gov/departments/office-of-homeless-services/'),
  -- Office of Reentry and Community Services
  ('719267c6-2cac-4fd1-b362-8f3b01e4a302', 'https://www.compass.dhs.pa.gov/home/#/', 'https://www.phila.gov/departments/division-of-reentry/'),
  -- Office of Reentry Partnerships
  ('02aae32b-3b9c-4aea-8320-8d917cc81b9e', 'https://www.phila.gov/departments/office-of-reentry-partnerships/', 'https://www.phila.gov/departments/division-of-reentry/'),
  -- Office of Student Rights and Responsibilities
  ('512c4d8c-706d-4a33-a9d6-8ba8dacae30d', 'philasd.org/studentrights/#homeless', 'https://www.philasd.org/studentrights/#homeless'),
  -- Pennsylvania Health Access Network
  ('9c24d522-e106-4d58-af8c-38e07e867649', 'pahealthaccess.org/gethelp/', 'https://www.pahealthaccess.org/get-help/'),
  -- Pennsylvania Prison Society
  ('52837d89-d4c9-43ea-b762-67d6580bf3aa', 'prisonsociety.org/', 'https://www.prisonsociety.org/'),
  -- Pennsylvania's County Assistance Office
  ('b868e16a-f0ec-4e94-8c6e-70657dfa36ef', 'https://www.pa.gov/en/agencies/dhs/contact/cao-information.html', 'https://www.pa.gov/agencies/dhs/contact/cao-information'),
  -- People Advancing Reintegration Recycle Works
  ('c465915a-2370-4c8c-8123-be1b4a0422d6', 'par-recycleworks.org/', 'https://par-recycleworks.org/'),
  -- People for People
  ('890e5a9f-39f6-4f0a-93d7-ff6cee377ac9', 'www.peopleforpeople.org', 'https://www.peopleforpeople.org/'),
  -- Philadelphia Access Center
  ('a246b220-56f7-4c22-92a8-0bd9f50911c8', 'www.philaccess.org', 'https://www.philaccess.org/'),
  -- Philadelphia Housing Authority
  ('de80bdb7-747c-4ae5-9444-55fbc52e9acc', 'pha.phila.gov', 'https://www.pha.phila.gov/'),
  -- Philadelphia Lawyers for Social Equity
  ('294847a3-d0de-479b-a602-605e9ada4a2c', 'plsephilly.org', 'https://plsephilly.org/'),
  -- Philadelphia Lawyers for Social Justice
  ('00e2bd5d-e0b6-420a-9772-364cba8b0ad4', 'plsephilly.org/', 'https://plsephilly.org/'),
  -- Philadelphia Opportunities Industrialization Center
  ('b22f6714-9a95-4999-ace4-5e5420349b77', 'oicphila.org/', 'https://oicphila.org/'),
  -- Philadelphia VIP
  ('d705c26d-93d8-4c73-a230-2e7a7d1a3e0e', 'phillyvip.org', 'https://phillyvip.org/'),
  -- Philadelphia Works
  ('c9df2a56-f375-418f-b3ee-7726ff829b27', 'www.philaworks.org', 'https://philaworks.org/'),
  -- Planet Fitness
  ('f97d230c-b8ec-4f02-bc4c-5c456ba058dd', 'https://www.planetfitness.com/gyms/philadelphia-south-philly-pa', 'https://www.planetfitness.com/gyms/philadelphia-south-philly-pa/'),
  -- Project HOME
  ('7e953deb-a32b-49af-8de9-488b1d03b039', 'projecthome.org', 'https://www.projecthome.org/'),
  -- Project HOME Outreach Coordination Center
  ('b0689925-3336-4e8e-8aa2-155a4c38a6d6', 'projecthome.org/outreach-coordination-center', 'https://www.projecthome.org/outreach-coordination-center'),
  -- Public Health Management Corporation
  ('6a53e6a3-857e-40d5-9f25-6114af60d7c1', 'phmc.org', 'https://phmc.org/'),
  -- Reentry Action Coalition
  ('c9796872-4914-4b5d-b1d8-5d3f247d9774', 'thenrwc.org/conference/', 'https://thenrwc.org/conference/'),
  -- Second Chances Ministries
  ('f78577ea-4964-42a4-a534-616aba8e91a8', '2ndchance-ministries.org', 'https://www.2ndchance-ministries.org/'),
  -- ShopRite Supermarket
  ('240ee96e-ed8e-42e2-91c0-3db27ef365d3', 'https://www.shoprite.com/sm/pickup/rsid/3000/BrownsSuperStores', 'https://brownsmarket.com/pages/browns-locations'),
  -- ShopRite Supermarket
  ('69e8339d-7d0e-4941-aa36-7ba81619864b', 'https://www.shoprite.com/sm/pickup/rsid/3000/BrownsSuperStores', 'https://brownsmarket.com/pages/browns-locations'),
  -- Sisters Returning Home
  ('147ea56c-ad4d-4d7f-b569-05167035be6c', 'www.sistersreturninghome.org', 'https://sistersreturninghome.org/'),
  -- SP Plus Parking
  ('15a4e6c3-095e-4768-9ff3-c66fa29aa649', 'spplus.com/', 'https://spplus.com/'),
  -- Station House Transitional Shelter
  ('c93d2808-a78d-4707-a3f5-8c9802cc3dc8', 'https://reentry.networkofcare.org/philadelphia-pa/services/agency?pid=stationhouseapartments_1147_12_0', 'https://hivphilly.org/detail/station-house-2601-north-broad-street-philadelphia/'),
  -- The Cenacle at Padre Pio Center
  ('81904986-8693-4f5a-a096-fad58e8b1fdf', 'cssphiladelphia.org', 'https://ccphila.org/'),
  -- The Center for Carceral Communities
  ('5cf8cca6-ad08-4959-8f44-2f600e203aa9', 'thecenterphilly.com/', 'https://www.thecenterphilly.com/'),
  -- The Center for Employment Opportunities
  ('6b386cc0-550c-42a6-95bd-f9d747bcafe7', 'https://www.ceoworks.org/philadelphia', 'https://www.ceoworks.org/locations/philadelphia'),
  -- The Fountain Fund
  ('3ac9fb88-e178-4e19-b620-654941c9eaee', 'www.fountainfund.org', 'https://www.fountainfund.org/'),
  -- The People's Paper Co-Op
  ('76aed978-7a5d-4c3a-bcd8-400d02f9ff03', 'peoplespaperco-op.weebly.com/', 'https://peoplespaperco-op.weebly.com/'),
  -- The Simple Way
  ('9e8c04fe-859c-4c6a-9490-965955f59550', 'thesimpleway.org/', 'https://thesimpleway.org/'),
  -- United Communities Southeast Philadelphia Houston Center
  ('6af82119-1ead-4d93-aa14-06ec7c97721e', 'https://www.idealist.org/en/nonprofit/8ec967532fce45ffb72e106ee97f211c-united-communities-southeast-philadelphia-philadelphia', 'https://www.gpca-phila.org/contact-us'),
  -- United Parcel Service
  ('c0ef3a05-64ac-4450-bb88-5f7cbc2ddd4c', 'https://locations.ups.com/us/en/pa/philadelphia/customer-center-004097.html', 'https://locations.ups.com/us/en/pa/philadelphia/'),
  -- Uplift Workforce Solutions
  ('bfa881ed-000b-4f4e-a665-c9fcad891669', 'upliftsolutions.org/', 'https://www.upliftsolutions.org/'),
  -- Urban League of Philadelphia
  ('9106ce4f-91c4-4e1c-94ce-c6421d34e193', 'www.urbanleaguephila.org', 'https://www.urbanleaguephila.org/'),
  -- Why Not Prosper Transitional House for Formerly Incarcerated Women
  ('b0da8576-8f1b-4b3d-8a36-a9c7397d66c7', 'why-not-prosper.org/', 'https://why-not-prosper.org/'),
  -- Youth Sentencing & Reentry Project
  ('2e4f26b3-1311-4369-90ae-541307038197', 'ysrp.org', 'https://www.ysrp.org/')
) as fixes(id, previous, replacement)
where r.id = fixes.id::uuid
  and r.is_published
  and r.website is not distinct from fixes.previous;
commit;
