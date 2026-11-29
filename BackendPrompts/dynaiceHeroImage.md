HeroImages


GET
/api/heroes


Parameters
Cancel
Name	Description
Language
string
(query)

--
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
  'https://realestate44.runasp.net/api/heroes' \
  -H 'accept: text/plain'
Request URL
https://realestate44.runasp.net/api/heroes
Server response
Code	Details
200	
Response body
Download
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    "items": [
      {
        "id": 2,
        "imageUrl": "images/heroes/727442f3-4d7e-4344-8b82-16254d4b9bd4.webp",
        "displayOrder": 1,
        "title": "string1",
        "description": "string"
      },
      {
        "id": 1,
        "imageUrl": "images/heroes/ca2d1849-2d7d-40a3-8e49-6b1eece14075.webp",
        "displayOrder": 2,
        "title": "string",
        "description": "string"
      }
    ],
    "pageNumber": 1,
    "totalPages": 1,
    "totalCount": 2,
    "hasPreviousPage": false,
    "hasNextPage": false
  },
  "errors": null
}
Response headers
 content-type: application/json; charset=utf-8 
 date: Sun,29 Nov 2026 13:20:02 GMT 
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
  "items": [
    {
      "id": 0,
      "imageUrl": "string",
      "displayOrder": 0,
      "title": "string",
      "description": "string"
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
/api/heroes


Parameters
Try it out
No parameters

Request body

multipart/form-data
Image
string($binary)
Title.En
string
Title.Ar
string
Title.De
string
Title.Ru
string
Description.En
string
Description.Ar
string
Description.De
string
Description.Ru
string
DisplayOrder
integer($int32)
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
  "data": {
    "id": 0,
    "imageUrl": "string",
    "displayOrder": 0,
    "title": {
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
    "createdAt": "2026-11-29T13:20:03.766Z",
    "createdBy": "string",
    "updatedAt": "2026-11-29T13:20:03.766Z",
    "updatedBy": "string"
  }
}
No links

GET
/api/heroes/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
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
  "id": 0,
  "imageUrl": "string",
  "displayOrder": 0,
  "title": {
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
  "createdAt": "2026-11-29T13:20:03.770Z",
  "createdBy": "string",
  "updatedAt": "2026-11-29T13:20:03.770Z",
  "updatedBy": "string"
}
No links

PUT
/api/heroes/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

multipart/form-data
Id
integer($int32)
Image
string($binary)
Title.En
string
Title.Ar
string
Title.De
string
Title.Ru
string
Description.En
string
Description.Ar
string
Description.De
string
Description.Ru
string
DisplayOrder
integer($int32)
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
  "data": {
    "id": 0,
    "imageUrl": "string",
    "displayOrder": 0,
    "title": {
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
    "createdAt": "2026-11-29T13:20:03.773Z",
    "createdBy": "string",
    "updatedAt": "2026-11-29T13:20:03.773Z",
    "updatedBy": "string"
  }
}
No links

DELETE
/api/heroes/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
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
  "data": true
}
No links

PUT
/api/heroes/display-order


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "items": [
    {
      "imageId": 0,
      "record": 0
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
  "data": true
}