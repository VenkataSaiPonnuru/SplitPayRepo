/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var mappings = {
        "name": "name",
        "email": "email",
        "password": "password",
        "phone": "phone",
        "CreatedBy": "CreatedBy",
        "LastUpdatedBy": "LastUpdatedBy",
        "CreatedDateTime": "CreatedDateTime",
        "LastUpdatedDateTime": "LastUpdatedDateTime",
        "SoftDeleteFlag": "SoftDeleteFlag",
    };
    Object.freeze(mappings);
    var typings = {
        "name": "string",
        "email": "string",
        "password": "string",
        "phone": "string",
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
        serviceName: "SplitPayDB",
        tableName: "Users"
    };
    Object.freeze(config);
    return config;
})