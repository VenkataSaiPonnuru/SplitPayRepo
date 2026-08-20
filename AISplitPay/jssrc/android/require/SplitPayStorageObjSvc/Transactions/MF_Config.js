/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var mappings = {
        "transaction_id": "transaction_id",
        "space_id": "space_id",
        "card_id": "card_id",
        "merchant": "merchant",
        "amount": "amount",
        "date": "date",
        "transIcon": "transIcon",
        "CreatedBy": "CreatedBy",
        "LastUpdatedBy": "LastUpdatedBy",
        "CreatedDateTime": "CreatedDateTime",
        "LastUpdatedDateTime": "LastUpdatedDateTime",
        "SoftDeleteFlag": "SoftDeleteFlag",
    };
    Object.freeze(mappings);
    var typings = {
        "transaction_id": "string",
        "space_id": "string",
        "card_id": "string",
        "merchant": "string",
        "amount": "string",
        "date": "string",
        "transIcon": "string",
        "CreatedBy": "string",
        "LastUpdatedBy": "string",
        "CreatedDateTime": "date",
        "LastUpdatedDateTime": "date",
        "SoftDeleteFlag": "boolean",
    }
    Object.freeze(typings);
    var primaryKeys = ["transaction_id", ];
    Object.freeze(primaryKeys);
    var config = {
        mappings: mappings,
        typings: typings,
        primaryKeys: primaryKeys,
        serviceName: "SplitPayStorageObjSvc",
        tableName: "Transactions"
    };
    Object.freeze(config);
    return config;
})