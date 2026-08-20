/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var mappings = {
        "email": "email",
        "name": "name",
        "password": "password",
        "phone": "phone",
        "provider": "provider",
        "CreatedBy": "CreatedBy",
        "LastUpdatedBy": "LastUpdatedBy",
        "CreatedDateTime": "CreatedDateTime",
        "LastUpdatedDateTime": "LastUpdatedDateTime",
        "SoftDeleteFlag": "SoftDeleteFlag",
    };
    Object.freeze(mappings);
    var typings = {
        "email": "string",
        "name": "string",
        "password": "string",
        "phone": "string",
        "provider": "string",
        "CreatedBy": "string",
        "LastUpdatedBy": "string",
        "CreatedDateTime": "date",
        "LastUpdatedDateTime": "date",
        "SoftDeleteFlag": "boolean",
    }
    Object.freeze(typings);
    var primaryKeys = ["email", ];
    Object.freeze(primaryKeys);
    var config = {
        mappings: mappings,
        typings: typings,
        primaryKeys: primaryKeys,
        serviceName: "SplitPayStorageObjSvc",
        tableName: "Members"
    };
    Object.freeze(config);
    return config;
})