Projects


GET
/api/Projects


Parameters
Cancel
Name	Description
Language
string
(query)

--
Currency
string
(query)

--
ProjectTypeId
integer($int32)
(query)
ProjectTypeId
MinimumPrice
number($double)
(query)
MinimumPrice
MaximumPrice
number($double)
(query)
MaximumPrice
IsFurniture
boolean
(query)

--
FurnitureType
integer($int32)
(query)

--
DeliveryDateFrom
string($date-time)
(query)
DeliveryDateFrom
DeliveryDateTo
string($date-time)
(query)
DeliveryDateTo
IsFeature
boolean
(query)

--
ProjectType
string
(query)

--
IsHotOffer
boolean
(query)

--
StartDateHotOffer
string($date-time)
(query)
StartDateHotOffer
EndDateHotOffer
string($date-time)
(query)
EndDateHotOffer
FeatureId
integer($int32)
(query)
FeatureId
FacilityId
integer($int32)
(query)
FacilityId
LocationId
integer($int32)
(query)
LocationId
IsLandingPage
boolean
(query)

--
PrimaryUnitServiceId
integer($int32)
(query)
PrimaryUnitServiceId
ResaleUnitServiceId
integer($int32)
(query)
ResaleUnitServiceId
SearchTerm
string
(query)
SearchTerm
Search
string
(query)
Search
SortBy
string
(query)
SortBy
SortDirection
string
(query)
SortDirection
PageNumber
integer($int32)
(query)
PageNumber
PageSize
integer($int32)
(query)
PageSize
Execute
Clear
Responses
Curl

curl -X 'GET' \
  'https://bluehorizonv2.runasp.net/api/Projects' \
  -H 'accept: text/plain'
Request URL
https://bluehorizonv2.runasp.net/api/Projects
Server response
Code	Details
200	
Response body
Download
{
  "success": true,
  "message": "",
  "data": {
    "items": [
      {
        "id": 13,
        "name": "Al Saraya Sahl Hasheesh",
        "description": "AL SARAYA RESORT | SAHL HASHEESH\n\nExclusive Red Sea Living.\n\nDiscover Al Saraya Resort, a unique residential destination in the heart of Sahl Hasheesh, combining elegant architecture, greenery and breathtaking Red Sea views.\n\nLocation:\n\n* Central location in Sahl Hasheesh.\n* 5-minute walk to the beach.\n* Elevated 60–80 meters above sea level.\n* 4 private entrances with 24/7 security.\n\nProject Details:\n\n* 80,000 sqm total land area.\n* 20% building footprint.\n* 80% greenery, landscaping and water features.\n* Low-rise buildings (G+3).\n* Elevators in all buildings.\n\nFacilities:\n\n* 8 Swimming Pools.\n* Clubhouse & Pool Restaurant.\n* Gym & Spa.\n* Padel & Sports Area.\n* Mini Market.\n* Beach Access.\n* 2 Boutique Hotels.\n* Property & Facility Management.\n\nAvailable Units:\nStudios, 1, 2 & 3 Bedroom Apartments.\n\nAll units are fully finished,",
        "displayOrder": 1,
        "isLandingPage": false,
        "locationId": 3,
        "locationName": "Sahl Hasheesh",
        "deliveryDate": "2027-12-31T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "TopSeller",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 33,
            "currency": "USD",
            "minimumPrice": 112740,
            "maximumPrice": 225665
          }
        ],
        "projectTypes": [
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 202,
            "imageUrl": "images/projects/76e31cae-7cd2-433b-b603-9d4d02d931ef.webp",
            "isPrimary": false
          },
          {
            "id": 203,
            "imageUrl": "images/projects/533611e5-a2de-4a02-9832-5d89fd70f4bd.webp",
            "isPrimary": false
          },
          {
            "id": 204,
            "imageUrl": "images/projects/d48140ad-7c12-4ac8-a4ad-f6167aa681b9.webp",
            "isPrimary": false
          },
          {
            "id": 205,
            "imageUrl": "images/projects/3b86f591-981b-4b91-941d-bd2fa3754cb8.webp",
            "isPrimary": false
          },
          {
            "id": 206,
            "imageUrl": "images/projects/4f6c5d4e-5b0c-4914-9903-09d8b4280916.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          },
          {
            "id": 24,
            "name": "Beach Access",
            "icon": "MdBeachAccess"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:52:47.2354344",
        "updatedBy": null,
        "updatedAt": "2026-12-17T13:16:14.1711634"
      },
      {
        "id": 15,
        "name": "Solfaryo Sahl Hasheesh",
        "description": "SOULFERYO – Sahl Hasheesh\n\nSOULFERYO befindet sich in Sahl Hasheesh, Hurghada, auf einer Höhe von 34 Metern über dem Meeresspiegel und bietet einen schönen Blick auf das Meer und die Golfplätze.\n\nProjektdetails:\n\n* Gesamtfläche: 53.000 m².\n* 250 Wohneinheiten.\n* 20 % bebaute Fläche.\n* 80 % Grünflächen und Landschaftsgestaltung.\n* Einkaufszentrum mit 1.500 m².\n\nAusstattung:\n\n* Swimmingpools.\n* Infinity-Pools.\n* Sandlagune.\n* Kinderpool.\n* Jacuzzi-Bereiche.\n* 3 Clubhäuser.\n\nImmobilientypen:\n\n* Boutique-Villen\n* Duplex-Wohnungen\n* Townhouses\n\nLage & Entfernungen:\n\n* 5 Minuten bis zur Old Town Sahl Hasheesh.\n* 15 Minuten bis zur Senzo Mall.\n* 20 Minuten bis zum Flughafen Hurghada.\n* 25 Minuten bis ins Zentrum von Hurghada.",
        "displayOrder": 2,
        "isLandingPage": false,
        "locationId": 3,
        "locationName": "Sahl Hasheesh",
        "deliveryDate": "2028-12-31T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "BigHit",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 41,
            "currency": "USD",
            "minimumPrice": 132213,
            "maximumPrice": 585070
          }
        ],
        "projectTypes": [
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 4,
            "name": "Chalet",
            "icon": "MdBeachAccess"
          },
          {
            "id": 5,
            "name": "Townhouse",
            "icon": "TbBuildings"
          },
          {
            "id": 6,
            "name": "Penthouse",
            "icon": "TbCrown"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 197,
            "imageUrl": "images/projects/25b26a4c-62b8-4c0a-8dd2-a1d787be318d.webp",
            "isPrimary": false
          },
          {
            "id": 198,
            "imageUrl": "images/projects/b50c4888-0c97-4844-a330-c5db15138941.webp",
            "isPrimary": false
          },
          {
            "id": 199,
            "imageUrl": "images/projects/a8dfdebe-63cf-40dd-a29d-ae4d985ab0e3.webp",
            "isPrimary": false
          },
          {
            "id": 200,
            "imageUrl": "images/projects/5139b69d-0588-45fb-af9c-6c37cc992840.webp",
            "isPrimary": false
          },
          {
            "id": 201,
            "imageUrl": "images/projects/40cacef5-3a36-4ffa-b257-42a6524a267d.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          },
          {
            "id": 24,
            "name": "Beach Access",
            "icon": "MdBeachAccess"
          },
          {
            "id": 26,
            "name": "LAGOON",
            "icon": "FaWaterLadder"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:52:55.4892176",
        "updatedBy": null,
        "updatedAt": "2026-12-17T13:35:59.5575496"
      },
      {
        "id": 16,
        "name": "Lavaya Villages Road",
        "description": "LAVAYA\n\nLavaya is located on Village Road in Hurghada, directly opposite Neverland Resort and close to Senzo Mall.\n\nThe project covers 63,000 sqm, featuring modern architecture, with 80% of the area dedicated to green spaces, landscaping, and water features, while 20% is allocated to buildings. It also includes a 6,000 sqm swimmable lagoon.\n\nUnit Types:\n\n* Apartments.\n* Townhouses.\n* Twin Houses.\n* Standalone Villas.\n\nFacilities & Amenities:\n\n* Swimmable Lagoon & Swimming Pools.\n* Clubhouse, Gym & Spa.\n* Restaurants & Cafés.\n* Kids’ Areas & Green Spaces.\n* Housekeeping & Maintenance Services.\n* 24/7 Security.\n* Commercial Areas & Residents’ Services.\n\nLocation & Distances:\n\n* Opposite Neverland.\n* 5 minutes from Senzo Mall.\n* 10 minutes from Hurghada Airport and Sahl Hasheesh.\n* 15 minutes from Makadi Bay.\n* 30 minutes from Soma Bay.\n* 40 minutes from El Gouna.",
        "displayOrder": 3,
        "isLandingPage": false,
        "locationId": 5,
        "locationName": "Villages Road",
        "deliveryDate": "2028-12-31T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "TopSeller",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 45,
            "currency": "USD",
            "minimumPrice": 82903,
            "maximumPrice": 350011
          }
        ],
        "projectTypes": [
          {
            "id": 2,
            "name": "Villa",
            "icon": "MdVilla"
          },
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 5,
            "name": "Townhouse",
            "icon": "TbBuildings"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 186,
            "imageUrl": "images/projects/2082a0a3-6dc0-4011-9e64-ed0fd4c35b41.webp",
            "isPrimary": false
          },
          {
            "id": 187,
            "imageUrl": "images/projects/45596695-4b3d-4c58-bdff-f79bdc247b47.webp",
            "isPrimary": false
          },
          {
            "id": 188,
            "imageUrl": "images/projects/8116fa8c-6d04-4d7d-8235-d31109fbb4e5.webp",
            "isPrimary": false
          },
          {
            "id": 189,
            "imageUrl": "images/projects/81e2dd08-2145-4406-b5fa-bd41673239bc.webp",
            "isPrimary": false
          },
          {
            "id": 190,
            "imageUrl": "images/projects/39f5fc74-1c12-406b-a443-2650e6f780cb.webp",
            "isPrimary": false
          },
          {
            "id": 191,
            "imageUrl": "images/projects/5681b6fd-22d3-43d3-bdeb-28648ab1a66d.webp",
            "isPrimary": false
          },
          {
            "id": 192,
            "imageUrl": "images/projects/98bcb76e-08d4-4d98-a9da-9e689ea9c62a.webp",
            "isPrimary": false
          },
          {
            "id": 193,
            "imageUrl": "images/projects/c9e7d0ae-84dd-46f7-abc7-b0587e4dd862.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          },
          {
            "id": 26,
            "name": "LAGOON",
            "icon": "FaWaterLadder"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:56:23.6415075",
        "updatedBy": null,
        "updatedAt": "2026-12-17T12:56:58.2138326"
      },
      {
        "id": 17,
        "name": "Tamaraya Resort",
        "description": "TAMARAYA (51,000 sqm)\n\nLocation: Next to Senzo Mall and opposite Neverland.\n\n* 20% Footprint\n* Masterplan by Studio 5\n* G+2 Low-Rise Buildings\n* Beach Access\n* Underground Parking\n* Clubhouse | Pool | Gym\n* Fully Finished Units",
        "displayOrder": 4,
        "isLandingPage": false,
        "locationId": 5,
        "locationName": "Villages Road",
        "deliveryDate": "2027-12-31T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "BigHit",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 49,
            "currency": "USD",
            "minimumPrice": 101696,
            "maximumPrice": 217330
          }
        ],
        "projectTypes": [
          {
            "id": 2,
            "name": "Villa",
            "icon": "MdVilla"
          },
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 5,
            "name": "Townhouse",
            "icon": "TbBuildings"
          },
          {
            "id": 6,
            "name": "Penthouse",
            "icon": "TbCrown"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 178,
            "imageUrl": "images/projects/c949d3cf-79a4-4ed4-a06a-9a7a4631ff20.webp",
            "isPrimary": false
          },
          {
            "id": 179,
            "imageUrl": "images/projects/fb6642d8-fdd1-405c-b720-004a8c888854.webp",
            "isPrimary": false
          },
          {
            "id": 180,
            "imageUrl": "images/projects/91d06de8-f7c6-4302-a651-20f61fffd61a.webp",
            "isPrimary": false
          },
          {
            "id": 181,
            "imageUrl": "images/projects/759bc435-379b-45bd-9b4b-ee481132352e.webp",
            "isPrimary": false
          },
          {
            "id": 182,
            "imageUrl": "images/projects/918ff4d1-98e0-4547-ba54-9f524a41010e.webp",
            "isPrimary": false
          },
          {
            "id": 183,
            "imageUrl": "images/projects/2e93b708-0592-4ee2-b0af-ffb188549fda.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          },
          {
            "id": 24,
            "name": "Beach Access",
            "icon": "MdBeachAccess"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:56:27.0578572",
        "updatedBy": null,
        "updatedAt": "2026-12-16T16:49:49.3596643"
      },
      {
        "id": 18,
        "name": "La Quinta Resort",
        "description": "LA QUINTA (45,000 sqm)\n\nLocation: Behind Sky, in the row of Neverland, after the empty plot.\n\n* 35,000 sqm villas area.\n* 10,000 sqm hotel area.\n* Total of 95 villas.\n* 5 swimming pools.\n* Hypermarket & pharmacy.\n* Built on 4 elevated terraces, reaching up to 40 meters.\n* 20% footprint.\n* Fully equipped infrastructure: electricity, water & sewage.\n* 20-year warranty on construction and 2-year warranty on finishing.\n* 4 gates.\n* Cafés & restaurants.\n* Each villa comes with a private garden and parking, with the option to add a private swimming pool.",
        "displayOrder": 5,
        "isLandingPage": false,
        "locationId": 5,
        "locationName": "Villages Road",
        "deliveryDate": "2027-12-30T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "Luxury",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 53,
            "currency": "USD",
            "minimumPrice": 141883,
            "maximumPrice": 324304
          }
        ],
        "projectTypes": [
          {
            "id": 2,
            "name": "Villa",
            "icon": "MdVilla"
          },
          {
            "id": 5,
            "name": "Townhouse",
            "icon": "TbBuildings"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 172,
            "imageUrl": "images/projects/21654fd3-d423-4209-9d8a-e4ac57462502.webp",
            "isPrimary": false
          },
          {
            "id": 173,
            "imageUrl": "images/projects/7924fa35-acb2-48a2-8417-f917adf6d1a6.webp",
            "isPrimary": false
          },
          {
            "id": 174,
            "imageUrl": "images/projects/bc46ab2d-8114-4fd8-b86a-71ed5b31f3c1.webp",
            "isPrimary": false
          },
          {
            "id": 175,
            "imageUrl": "images/projects/de92b5ac-3454-48bd-80c4-31823e9d24fb.webp",
            "isPrimary": false
          },
          {
            "id": 176,
            "imageUrl": "images/projects/82d7f797-0db5-4103-af6a-ff66b48ff8ff.webp",
            "isPrimary": false
          },
          {
            "id": 177,
            "imageUrl": "images/projects/928776de-e48b-40bf-b31c-ca1f74d776d5.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:56:30.6108231",
        "updatedBy": null,
        "updatedAt": "2026-12-16T14:05:19.9462859"
      },
      {
        "id": 19,
        "name": "Venecia Hurghada",
        "description": "VENECIA – 50 Acres\nLocation: Quraa Road, opposite Jasmine Palace.\n20% building footprint.\nMixed-use development: Commercial, Residential & Administrative.\nVillas: Standalone, Townhouses & Twin Villas.\nApartments: 1 & 2 Bedrooms.\nCommercial strip mall covering 45,000 sqm.\nMedical Center.\nEach villa features private parking, a swimming pool and a private garden.\nClubhouse.\nKids' Area.\nAqua Park covering 9,500 sqm.\n24/7 Security.\nParking Areas.\nRestaurants & Cafés",
        "displayOrder": 6,
        "isLandingPage": false,
        "locationId": 5,
        "locationName": "Villages Road",
        "deliveryDate": "2028-12-31T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "TopSeller",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 57,
            "currency": "USD",
            "minimumPrice": 66927,
            "maximumPrice": 462775
          }
        ],
        "projectTypes": [
          {
            "id": 2,
            "name": "Villa",
            "icon": "MdVilla"
          },
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 4,
            "name": "Chalet",
            "icon": "MdBeachAccess"
          },
          {
            "id": 5,
            "name": "Townhouse",
            "icon": "TbBuildings"
          },
          {
            "id": 6,
            "name": "Penthouse",
            "icon": "TbCrown"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 159,
            "imageUrl": "images/projects/e936cdee-1e81-4d14-9c00-ac92f72aafba.webp",
            "isPrimary": false
          },
          {
            "id": 160,
            "imageUrl": "images/projects/ae221d61-b018-4882-840a-038aa05949d4.webp",
            "isPrimary": false
          },
          {
            "id": 161,
            "imageUrl": "images/projects/c8a66c02-f818-47a2-b48a-e44bf3838ce6.webp",
            "isPrimary": false
          },
          {
            "id": 162,
            "imageUrl": "images/projects/d0a6e223-48da-4bf1-bead-9c3a843bee21.webp",
            "isPrimary": false
          },
          {
            "id": 163,
            "imageUrl": "images/projects/df0e846b-74af-4c70-bf28-c3a461bcce06.webp",
            "isPrimary": false
          },
          {
            "id": 164,
            "imageUrl": "images/projects/8b21e4bd-2b52-4a4b-ae3f-c34d078e7873.webp",
            "isPrimary": false
          },
          {
            "id": 165,
            "imageUrl": "images/projects/79431ee3-9a67-4312-9e77-ed6a549e471f.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:56:34.031791",
        "updatedBy": null,
        "updatedAt": "2026-12-15T18:15:45.8544901"
      },
      {
        "id": 20,
        "name": "Long Beach Residence",
        "description": "Long Beach Residence (63,000 m²)\n\nLocation: Red Sea, Hurghada, located on the road to Sahl Hasheesh, near Hurghada International Airport.\n\n* Private beach with free access.\n* 6 swimming pools.\n* Gym & Spa.\n* Commercial shops.\n* Restaurants & Cafés.\n* Pharmacies.\n* 20% discount on all our services.\n* Various unit types.\n* Loading ratio: 18%.",
        "displayOrder": 7,
        "isLandingPage": false,
        "locationId": 5,
        "locationName": "Villages Road",
        "deliveryDate": "2027-12-30T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": true,
        "projectType": "Luxury",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 61,
            "currency": "USD",
            "minimumPrice": 68000,
            "maximumPrice": 225000
          }
        ],
        "projectTypes": [
          {
            "id": 2,
            "name": "Villa",
            "icon": "MdVilla"
          },
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 5,
            "name": "Townhouse",
            "icon": "TbBuildings"
          },
          {
            "id": 6,
            "name": "Penthouse",
            "icon": "TbCrown"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 153,
            "imageUrl": "images/projects/df79e097-bf06-4779-97f2-c469f67b3c93.webp",
            "isPrimary": false
          },
          {
            "id": 154,
            "imageUrl": "images/projects/b6af37ca-335d-42f8-8952-369049b23623.webp",
            "isPrimary": false
          },
          {
            "id": 155,
            "imageUrl": "images/projects/49c4c0f2-43db-45b4-ac9b-49a4695bb878.webp",
            "isPrimary": false
          },
          {
            "id": 156,
            "imageUrl": "images/projects/cefa5e3e-d693-435f-b39e-db7a36d38a7f.webp",
            "isPrimary": false
          },
          {
            "id": 157,
            "imageUrl": "images/projects/35f159fe-efd1-4572-93de-cc5b81eb1ffc.webp",
            "isPrimary": false
          },
          {
            "id": 158,
            "imageUrl": "images/projects/474f1df5-230b-4f59-a846-824ef1a09b93.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          },
          {
            "id": 24,
            "name": "Beach Access",
            "icon": "MdBeachAccess"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T08:56:36.8473198",
        "updatedBy": null,
        "updatedAt": "2026-12-16T10:52:32.5933687"
      },
      {
        "id": 27,
        "name": "Riva El Mamsha",
        "description": "RIVA is ideally located between Hurghada’s Mamsha Promenade and the shores of the Red Sea.\n\nProject Features:\n\n* Private beach with 250 m beachfront\n* Underground parking\n* Walking pathways\n* Year-round services\n* Security\n* Swimming pools\n* Sea views\n* Landscaped areas\n* Fully finished units\n* Boutique hotel\n* Commercial strip mall with direct access to Mamsha\n* Natural lagoons covering 12,000 m²\n* Marina access\n* 18% loading ratio\n* 60% landscaped areas and water features\n* Kids’ area",
        "displayOrder": 8,
        "isLandingPage": false,
        "locationId": 7,
        "locationName": "Airport Road & El Mamsha",
        "deliveryDate": "2028-12-12T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": true,
        "projectType": "TopSeller",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 89,
            "currency": "USD",
            "minimumPrice": 146381,
            "maximumPrice": 275270
          }
        ],
        "projectTypes": [
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 141,
            "imageUrl": "images/projects/4bcf6b14-715c-4bb4-b6c2-085a081886dc.webp",
            "isPrimary": false
          },
          {
            "id": 142,
            "imageUrl": "images/projects/4fb0ac71-e71b-4e7f-abe0-98a9ab35ea04.webp",
            "isPrimary": false
          },
          {
            "id": 143,
            "imageUrl": "images/projects/dec8d864-923d-458d-ba20-bcdf84774a7d.webp",
            "isPrimary": false
          },
          {
            "id": 144,
            "imageUrl": "images/projects/50ff328b-5191-425b-8a62-d03fa2c7c754.webp",
            "isPrimary": false
          },
          {
            "id": 145,
            "imageUrl": "images/projects/bb843963-ff6f-4aba-b2c7-05811d07439a.webp",
            "isPrimary": false
          },
          {
            "id": 146,
            "imageUrl": "images/projects/d772daa9-5b33-44c7-b4ba-31f5ebb8dfac.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 22,
            "name": "Private Beach",
            "icon": "TbBeach"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T09:07:05.7884373",
        "updatedBy": null,
        "updatedAt": "2026-12-15T12:59:05.1736242"
      },
      {
        "id": 32,
        "name": "Aldau Heights",
        "description": "Aldau Heights – 90,000 sqm\n3 underground floors + Ground + 4 floors.\n40% building footprint.\nUnderground parking.\nHousekeeping services.\nElevators.\nKids’ playgrounds.\nSwimming pools for adults and children.\nWalking and jogging tracks.\nShops, cafés and restaurants.\n24/7 security.\nCommercial area extending along the entire project.\nOne of the highest rental rates in Hurghada, reaching $600 per month.",
        "displayOrder": 9,
        "isLandingPage": false,
        "locationId": 7,
        "locationName": "Airport Road & El Mamsha",
        "deliveryDate": "2029-09-12T00:00:00",
        "isFurniture": false,
        "furnitureType": "None",
        "isFeature": false,
        "projectType": "TopSeller",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 109,
            "currency": "USD",
            "minimumPrice": 185650,
            "maximumPrice": 442987
          }
        ],
        "projectTypes": [
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 6,
            "name": "Penthouse",
            "icon": "TbCrown"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 166,
            "imageUrl": "images/projects/d2eb1e5a-98b6-4a09-a702-7547109b2cc4.webp",
            "isPrimary": false
          },
          {
            "id": 167,
            "imageUrl": "images/projects/46274902-6faf-4dfb-9a71-5807afc239a8.webp",
            "isPrimary": false
          },
          {
            "id": 168,
            "imageUrl": "images/projects/1652d59e-cd7b-4b83-baab-028e7fba1684.webp",
            "isPrimary": false
          },
          {
            "id": 169,
            "imageUrl": "images/projects/b96d4588-fb77-4524-8c9b-2fd0015357c4.webp",
            "isPrimary": false
          },
          {
            "id": 170,
            "imageUrl": "images/projects/2090cab6-f330-4f43-b89d-1650ea63b91e.webp",
            "isPrimary": false
          },
          {
            "id": 171,
            "imageUrl": "images/projects/408202df-3479-4e5f-b1ad-f2a674f7b7a9.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T09:07:25.8022508",
        "updatedBy": null,
        "updatedAt": "2026-12-16T16:20:23.2652961"
      },
      {
        "id": 34,
        "name": "Sea Breeze",
        "description": "Sea Breeze– Prime Location in Sheraton\n\nLocated on Sheraton Road, next to Dream Beach and Marriott Hotel, Seapeace offers a prime location in one of Hurghada’s most desirable areas.\n\nBuilt on a total land area of 10,500sqm, the project offers residential units ranging from studios to 2-bedroom apartments, surrounded by green landscapes and fully integrated facilities.\n\nProject Features:\n*Green Contract\n* Green landscape\n* Fully equipped gym\n* Spa\n* Beachfront access\n* Marina\n* Underground parking\n* Additional outdoor parking in front of the project\n\nStarting Prices: 123,150$",
        "displayOrder": 10,
        "isLandingPage": false,
        "locationId": 8,
        "locationName": "Sheraton & El Hadaba",
        "deliveryDate": "2027-12-31T00:00:00",
        "isFurniture": true,
        "furnitureType": "Semi",
        "isFeature": false,
        "projectType": "TopSeller",
        "isHotOffer": false,
        "startDateHotOffer": null,
        "endDateHotOffer": null,
        "prices": [
          {
            "id": 117,
            "currency": "USD",
            "minimumPrice": 95799,
            "maximumPrice": 414515
          }
        ],
        "projectTypes": [
          {
            "id": 3,
            "name": "Apartment",
            "icon": "MdApartment"
          },
          {
            "id": 7,
            "name": "Resort Residence",
            "icon": "MdHotel"
          }
        ],
        "images": [
          {
            "id": 147,
            "imageUrl": "images/projects/05b03094-6603-4bb8-89f2-c5af157b0b26.webp",
            "isPrimary": false
          },
          {
            "id": 148,
            "imageUrl": "images/projects/8012a691-a7fc-4d2c-b3b5-6b2bb4c0a705.webp",
            "isPrimary": false
          },
          {
            "id": 149,
            "imageUrl": "images/projects/41971e53-2bca-4152-ac6a-cc82ebeb24ef.webp",
            "isPrimary": false
          },
          {
            "id": 150,
            "imageUrl": "images/projects/d298cc76-93b2-4096-9123-a7d846112192.webp",
            "isPrimary": false
          },
          {
            "id": 151,
            "imageUrl": "images/projects/5f189b18-fd27-4e13-9760-69f59d853a45.webp",
            "isPrimary": false
          }
        ],
        "facilities": [
          {
            "id": 17,
            "name": "Swimming Pool",
            "icon": "MdPool"
          },
          {
            "id": 18,
            "name": "Private Parking",
            "icon": "MdLocalParking"
          },
          {
            "id": 19,
            "name": "24/7 Security",
            "icon": "LuCctv"
          },
          {
            "id": 20,
            "name": "Gym",
            "icon": "TbBarbell"
          },
          {
            "id": 21,
            "name": "Garden",
            "icon": "TbPlant"
          },
          {
            "id": 22,
            "name": "Private Beach",
            "icon": "TbBeach"
          },
          {
            "id": 23,
            "name": "Elevator",
            "icon": "MdElevator"
          }
        ],
        "primaryUnits": null,
        "resales": null,
        "createdBy": null,
        "createdAt": "2026-11-26T09:10:18.0022285",
        "updatedBy": null,
        "updatedAt": "2026-12-15T11:46:07.7550276"
      }
    ],
    "pageNumber": 1,
    "totalPages": 3,
    "totalCount": 26,
    "hasPreviousPage": false,
    "hasNextPage": true
  },
  "errors": null
}
Response headers
 content-type: application/json; charset=utf-8 
 date: Tue,22 Dec 2026 14:06:17 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "items": [
      {
        "id": 0,
        "name": "string",
        "description": "string",
        "displayOrder": 0,
        "isLandingPage": true,
        "locationId": 0,
        "locationName": "string",
        "deliveryDate": "2026-12-22T14:06:18.610Z",
        "isFurniture": true,
        "furnitureType": "string",
        "isFeature": true,
        "projectType": "string",
        "isHotOffer": true,
        "startDateHotOffer": "2026-12-22T14:06:18.610Z",
        "endDateHotOffer": "2026-12-22T14:06:18.610Z",
        "prices": [
          {
            "id": 0,
            "currency": "string",
            "minimumPrice": 0,
            "maximumPrice": 0
          }
        ],
        "projectTypes": [
          {
            "id": 0,
            "name": "string",
            "icon": "string"
          }
        ],
        "images": [
          {
            "id": 0,
            "imageUrl": "string",
            "isPrimary": true
          }
        ],
        "facilities": [
          {
            "id": 0,
            "name": "string",
            "icon": "string"
          }
        ],
        "primaryUnits": [
          {
            "id": 0,
            "markerId": "string",
            "name": "string",
            "description": "string",
            "area": 0,
            "noBathRoom": 0,
            "noBedRoom": 0,
            "noKitchen": 0,
            "propertyType": "string",
            "floorNumber": 0,
            "view": "string",
            "floorName": "string",
            "isFeatured": true,
            "isActive": true,
            "isMaintenance": true,
            "maintenanceType": "string",
            "maintenanceTotalPrice": 0,
            "maintenanceYearlyPrice": 0,
            "projectId": 0,
            "projectName": "string",
            "prices": [
              {
                "id": 0,
                "currency": "string",
                "price": 0
              }
            ],
            "images": [
              {
                "id": 0,
                "imageUrl": "string",
                "isPrimary": true,
                "sortOrder": 0
              }
            ],
            "services": [
              {
                "id": 0,
                "name": "string",
                "icon": "string"
              }
            ],
            "reviews": [
              {
                "id": 0,
                "fullName": "string",
                "comment": "string",
                "rate": 0,
                "createdAt": "2026-12-22T14:06:18.610Z"
              }
            ],
            "createdBy": "string",
            "createdAt": "2026-12-22T14:06:18.610Z",
            "updatedBy": "string",
            "updatedAt": "2026-12-22T14:06:18.610Z"
          }
        ],
        "resales": [
          {
            "id": 0,
            "markerId": "string",
            "name": "string",
            "description": "string",
            "area": 0,
            "noBathRoom": 0,
            "noBedRoom": 0,
            "noKitchen": 0,
            "floorName": "string",
            "floorNumber": 0,
            "view": "string",
            "propertyType": "string",
            "isFeatured": true,
            "isActive": true,
            "isMaintenance": true,
            "maintenanceType": "string",
            "maintenanceTotalPrice": 0,
            "maintenanceYearlyPrice": 0,
            "projectName": "string",
            "project": {
              "id": 0,
              "name": "string",
              "description": "string"
            },
            "prices": [
              {
                "id": 0,
                "currency": "string",
                "price": 0
              }
            ],
            "imageUrls": [
              "string"
            ],
            "services": [
              {
                "id": 0,
                "name": "string",
                "icon": "string"
              }
            ],
            "createdBy": "string",
            "createdAt": "2026-12-22T14:06:18.610Z",
            "updatedBy": "string",
            "updatedAt": "2026-12-22T14:06:18.610Z"
          }
        ],
        "createdBy": "string",
        "createdAt": "2026-12-22T14:06:18.610Z",
        "updatedBy": "string",
        "updatedAt": "2026-12-22T14:06:18.610Z"
      }
    ],
    "pageNumber": 0,
    "totalPages": 0,
    "totalCount": 0,
    "hasPreviousPage": true,
    "hasNextPage": true
  },
  "errors": "string"
}
No links

PUT
/api/Projects/reorder


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "projectOrders": [
    {
      "projectId": 0,
      "displayOrder": 0
    }
  ]
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "succeeded": true,
  "errors": [
    "string"
  ],
  "data": [
    {
      "projectId": 0,
      "displayOrder": 0
    }
  ]
}