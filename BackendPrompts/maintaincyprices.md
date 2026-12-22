PrimaryUnits


GET
/api/primary-units


Parameters
Try it out
Name	Description
Language
string
(query)
Available values : en, ar, de, ru


--
SearchTerm
string
(query)
SearchTerm
Search
string
(query)
Search
ProjectId
integer($int32)
(query)
ProjectId
PropertyType
string
(query)
PropertyType
MinPrice
number($double)
(query)
MinPrice
MaxPrice
number($double)
(query)
MaxPrice
IsFeatured
boolean
(query)

--
IsActive
boolean
(query)

--
PrimaryUnitServiceId
integer($int32)
(query)
PrimaryUnitServiceId
SortBy
string
(query)
SortBy
SortDirection
string
(query)
SortDirection
Currency
string
(query)
Available values : EUR, USD, EGP, GBP


--
PageNumber
integer($int32)
(query)
PageNumber
PageSize
integer($int32)
(query)
PageSize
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
  "items": [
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
          "createdAt": "2026-12-22T12:15:04.815Z"
        }
      ],
      "createdBy": "string",
      "createdAt": "2026-12-22T12:15:04.815Z",
      "updatedBy": "string",
      "updatedAt": "2026-12-22T12:15:04.815Z"
    }
  ],
  "pageNumber": 0,
  "totalPages": 0,
  "totalCount": 0,
  "hasPreviousPage": true,
  "hasNextPage": true
}
No links

POST
/api/primary-units


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "projectId": 0,
  "name": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "description": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "view": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "area": 0,
  "noBathRoom": 0,
  "noBedRoom": 0,
  "noKitchen": 0,
  "propertyType": "string",
  "floorNumber": 0,
  "floorName": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "isFeatured": true,
  "priceUSD": 0,
  "serviceIds": [
    0
  ],
  "isMaintenance": true,
  "maintenanceType": 0,
  "maintenanceTotalPrice": 0,
  "maintenanceYearlyPrice": 0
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
0
No links

GET
/api/primary-units/{id}



PUT
/api/primary-units/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

application/json
Example Value
Schema
{
  "projectId": 0,
  "name": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "description": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "view": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "area": 0,
  "noBathRoom": 0,
  "noBedRoom": 0,
  "noKitchen": 0,
  "propertyType": "string",
  "floorNumber": 0,
  "floorName": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "isFeatured": true,
  "priceUSD": 0,
  "serviceIds": [
    0
  ],
  "isMaintenance": true,
  "maintenanceType": 0,
  "maintenanceTotalPrice": 0,
  "maintenanceYearlyPrice": 0
}

Resale


GET
/api/resales


Parameters
Try it out
Name	Description
Language
string
(query)
Available values : en, ar, de, ru


--
Currency
string
(query)
Available values : EUR, USD, EGP, GBP


--
SearchTerm
string
(query)
SearchTerm
Search
string
(query)
Search
MinPrice
number($double)
(query)
MinPrice
MaxPrice
number($double)
(query)
MaxPrice
PropertyType
string
(query)
PropertyType
ProjectId
integer($int32)
(query)
ProjectId
IsFeatured
boolean
(query)

--
IsActive
boolean
(query)

--
ResaleUnitServiceId
integer($int32)
(query)
ResaleUnitServiceId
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
  "items": [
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
      "createdAt": "2026-12-22T12:27:08.770Z",
      "updatedBy": "string",
      "updatedAt": "2026-12-22T12:27:08.770Z"
    }
  ],
  "pageNumber": 0,
  "totalPages": 0,
  "totalCount": 0,
  "hasPreviousPage": true,
  "hasNextPage": true
}
No links

POST
/api/resales


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "projectId": 0,
  "name": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "description": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "view": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "propertyType": "string",
  "noBathRoom": 0,
  "noBedRoom": 0,
  "noKitchen": 0,
  "floorNumber": 0,
  "area": 0,
  "floorName": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "isFeatured": true,
  "serviceIds": [
    0
  ],
  "priceUSD": 0,
  "isMaintenance": true,
  "maintenanceType": 0,
  "maintenanceTotalPrice": 0,
  "maintenanceYearlyPrice": 0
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
0
No links

GET
/api/resales/{id}



PUT
/api/resales/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

application/json
Example Value
Schema
{
  "name": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "description": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "view": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "propertyType": "Apartment",
  "noBathRoom": 0,
  "noBedRoom": 0,
  "noKitchen": 0,
  "area": 0,
  "floorNumber": 0,
  "floorName": {
    "en": "string",
    "ar": "string",
    "de": "string",
    "ru": "string"
  },
  "serviceIds": [
    0
  ],
  "priceUSD": 0,
  "isFeatured": true,
  "isMaintenance": true,
  "maintenanceType": 0,
  "maintenanceTotalPrice": 0,
  "maintenanceYearlyPrice": 0
}