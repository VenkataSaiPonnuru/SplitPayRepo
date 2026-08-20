/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var mappings = {
        "card_id": "card_id",
        "space_id": "space_id",
        "card_number": "card_number",
        "expiry": "expiry",
        "card_type": "card_type",
        "available_balance": "available_balance",
        "credit_limit": "credit_limit",
        "status": "status",
        "CreatedBy": "CreatedBy",
        "LastUpdatedBy": "LastUpdatedBy",
        "CreatedDateTime": "CreatedDateTime",
        "LastUpdatedDateTime": "LastUpdatedDateTime",
        "SoftDeleteFlag": "SoftDeleteFlag",
    };
    Object.freeze(mappings);
    var typings = {
        "card_id": "string",
        "space_id": "string",
        "card_number": "number",
        "expiry": "string",
        "card_type": "string",
        "available_balance": "string",
        "credit_limit": "string",
        "status": "string",
        "CreatedBy": "string",
        "LastUpdatedBy": "string",
        "CreatedDateTime": "date",
        "LastUpdatedDateTime": "date",
        "SoftDeleteFlag": "boolean",
    }
    Object.freeze(typings);
    var primaryKeys = ["card_id", ];
    Object.freeze(primaryKeys);
    var config = {
        mappings: mappings,
        typings: typings,
        primaryKeys: primaryKeys,
        serviceName: "SplitPayStorageObjSvc",
        tableName: "Cards"
    };
    Object.freeze(config);
    return config;
})