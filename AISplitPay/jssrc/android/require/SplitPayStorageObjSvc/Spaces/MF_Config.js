/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var mappings = {
        "space_id": "space_id",
        "name": "name",
        "description": "description",
        "created_by_email": "created_by_email",
        "membersList": "membersList",
        "rule": "rule",
        "spaceIcon": "spaceIcon",
        "CreatedBy": "CreatedBy",
        "LastUpdatedBy": "LastUpdatedBy",
        "CreatedDateTime": "CreatedDateTime",
        "LastUpdatedDateTime": "LastUpdatedDateTime",
        "SoftDeleteFlag": "SoftDeleteFlag",
    };
    Object.freeze(mappings);
    var typings = {
        "space_id": "string",
        "name": "string",
        "description": "string",
        "created_by_email": "string",
        "membersList": "string",
        "rule": "string",
        "spaceIcon": "string",
        "CreatedBy": "string",
        "LastUpdatedBy": "string",
        "CreatedDateTime": "date",
        "LastUpdatedDateTime": "date",
        "SoftDeleteFlag": "boolean",
    }
    Object.freeze(typings);
    var primaryKeys = ["space_id", ];
    Object.freeze(primaryKeys);
    var config = {
        mappings: mappings,
        typings: typings,
        primaryKeys: primaryKeys,
        serviceName: "SplitPayStorageObjSvc",
        tableName: "Spaces"
    };
    Object.freeze(config);
    return config;
})