/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = voltmx.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "Cards", "objectService" : "SplitPayStorageObjSvc"};

    var setterFunctions = {
        card_id: function(val, state) {
            context["field"] = "card_id";
            context["metadata"] = (objectMetadata ? objectMetadata["card_id"] : null);
            state['card_id'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        space_id: function(val, state) {
            context["field"] = "space_id";
            context["metadata"] = (objectMetadata ? objectMetadata["space_id"] : null);
            state['space_id'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        card_number: function(val, state) {
            context["field"] = "card_number";
            context["metadata"] = (objectMetadata ? objectMetadata["card_number"] : null);
            state['card_number'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        expiry: function(val, state) {
            context["field"] = "expiry";
            context["metadata"] = (objectMetadata ? objectMetadata["expiry"] : null);
            state['expiry'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        card_type: function(val, state) {
            context["field"] = "card_type";
            context["metadata"] = (objectMetadata ? objectMetadata["card_type"] : null);
            state['card_type'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        available_balance: function(val, state) {
            context["field"] = "available_balance";
            context["metadata"] = (objectMetadata ? objectMetadata["available_balance"] : null);
            state['available_balance'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        credit_limit: function(val, state) {
            context["field"] = "credit_limit";
            context["metadata"] = (objectMetadata ? objectMetadata["credit_limit"] : null);
            state['credit_limit'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        status: function(val, state) {
            context["field"] = "status";
            context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
            state['status'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        CreatedBy: function(val, state) {
            context["field"] = "CreatedBy";
            context["metadata"] = (objectMetadata ? objectMetadata["CreatedBy"] : null);
            state['CreatedBy'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        LastUpdatedBy: function(val, state) {
            context["field"] = "LastUpdatedBy";
            context["metadata"] = (objectMetadata ? objectMetadata["LastUpdatedBy"] : null);
            state['LastUpdatedBy'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        CreatedDateTime: function(val, state) {
            context["field"] = "CreatedDateTime";
            context["metadata"] = (objectMetadata ? objectMetadata["CreatedDateTime"] : null);
            state['CreatedDateTime'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        LastUpdatedDateTime: function(val, state) {
            context["field"] = "LastUpdatedDateTime";
            context["metadata"] = (objectMetadata ? objectMetadata["LastUpdatedDateTime"] : null);
            state['LastUpdatedDateTime'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        SoftDeleteFlag: function(val, state) {
            context["field"] = "SoftDeleteFlag";
            context["metadata"] = (objectMetadata ? objectMetadata["SoftDeleteFlag"] : null);
            state['SoftDeleteFlag'] = voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function Cards(defaultValues) {
        var privateState = {};
        context["field"] = "card_id";
        context["metadata"] = (objectMetadata ? objectMetadata["card_id"] : null);
        privateState.card_id = defaultValues ?
            (defaultValues["card_id"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["card_id"], context) :
                null) :
            null;

        context["field"] = "space_id";
        context["metadata"] = (objectMetadata ? objectMetadata["space_id"] : null);
        privateState.space_id = defaultValues ?
            (defaultValues["space_id"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["space_id"], context) :
                null) :
            null;

        context["field"] = "card_number";
        context["metadata"] = (objectMetadata ? objectMetadata["card_number"] : null);
        privateState.card_number = defaultValues ?
            (defaultValues["card_number"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["card_number"], context) :
                null) :
            null;

        context["field"] = "expiry";
        context["metadata"] = (objectMetadata ? objectMetadata["expiry"] : null);
        privateState.expiry = defaultValues ?
            (defaultValues["expiry"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["expiry"], context) :
                null) :
            null;

        context["field"] = "card_type";
        context["metadata"] = (objectMetadata ? objectMetadata["card_type"] : null);
        privateState.card_type = defaultValues ?
            (defaultValues["card_type"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["card_type"], context) :
                null) :
            null;

        context["field"] = "available_balance";
        context["metadata"] = (objectMetadata ? objectMetadata["available_balance"] : null);
        privateState.available_balance = defaultValues ?
            (defaultValues["available_balance"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["available_balance"], context) :
                null) :
            null;

        context["field"] = "credit_limit";
        context["metadata"] = (objectMetadata ? objectMetadata["credit_limit"] : null);
        privateState.credit_limit = defaultValues ?
            (defaultValues["credit_limit"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["credit_limit"], context) :
                null) :
            null;

        context["field"] = "status";
        context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
        privateState.status = defaultValues ?
            (defaultValues["status"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["status"], context) :
                null) :
            null;

        context["field"] = "CreatedBy";
        context["metadata"] = (objectMetadata ? objectMetadata["CreatedBy"] : null);
        privateState.CreatedBy = defaultValues ?
            (defaultValues["CreatedBy"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["CreatedBy"], context) :
                null) :
            null;

        context["field"] = "LastUpdatedBy";
        context["metadata"] = (objectMetadata ? objectMetadata["LastUpdatedBy"] : null);
        privateState.LastUpdatedBy = defaultValues ?
            (defaultValues["LastUpdatedBy"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["LastUpdatedBy"], context) :
                null) :
            null;

        context["field"] = "CreatedDateTime";
        context["metadata"] = (objectMetadata ? objectMetadata["CreatedDateTime"] : null);
        privateState.CreatedDateTime = defaultValues ?
            (defaultValues["CreatedDateTime"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["CreatedDateTime"], context) :
                null) :
            null;

        context["field"] = "LastUpdatedDateTime";
        context["metadata"] = (objectMetadata ? objectMetadata["LastUpdatedDateTime"] : null);
        privateState.LastUpdatedDateTime = defaultValues ?
            (defaultValues["LastUpdatedDateTime"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["LastUpdatedDateTime"], context) :
                null) :
            null;

        context["field"] = "SoftDeleteFlag";
        context["metadata"] = (objectMetadata ? objectMetadata["SoftDeleteFlag"] : null);
        privateState.SoftDeleteFlag = defaultValues ?
            (defaultValues["SoftDeleteFlag"] ?
                voltmx.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["SoftDeleteFlag"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "card_id": {
                get: function() {
                    context["field"] = "card_id";
                    context["metadata"] = (objectMetadata ? objectMetadata["card_id"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.card_id, context);
                },
                set: function(val) {
                    setterFunctions['card_id'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "space_id": {
                get: function() {
                    context["field"] = "space_id";
                    context["metadata"] = (objectMetadata ? objectMetadata["space_id"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.space_id, context);
                },
                set: function(val) {
                    setterFunctions['space_id'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "card_number": {
                get: function() {
                    context["field"] = "card_number";
                    context["metadata"] = (objectMetadata ? objectMetadata["card_number"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.card_number, context);
                },
                set: function(val) {
                    setterFunctions['card_number'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "expiry": {
                get: function() {
                    context["field"] = "expiry";
                    context["metadata"] = (objectMetadata ? objectMetadata["expiry"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.expiry, context);
                },
                set: function(val) {
                    setterFunctions['expiry'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "card_type": {
                get: function() {
                    context["field"] = "card_type";
                    context["metadata"] = (objectMetadata ? objectMetadata["card_type"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.card_type, context);
                },
                set: function(val) {
                    setterFunctions['card_type'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "available_balance": {
                get: function() {
                    context["field"] = "available_balance";
                    context["metadata"] = (objectMetadata ? objectMetadata["available_balance"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.available_balance, context);
                },
                set: function(val) {
                    setterFunctions['available_balance'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "credit_limit": {
                get: function() {
                    context["field"] = "credit_limit";
                    context["metadata"] = (objectMetadata ? objectMetadata["credit_limit"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.credit_limit, context);
                },
                set: function(val) {
                    setterFunctions['credit_limit'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "status": {
                get: function() {
                    context["field"] = "status";
                    context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.status, context);
                },
                set: function(val) {
                    setterFunctions['status'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "CreatedBy": {
                get: function() {
                    context["field"] = "CreatedBy";
                    context["metadata"] = (objectMetadata ? objectMetadata["CreatedBy"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.CreatedBy, context);
                },
                set: function(val) {
                    setterFunctions['CreatedBy'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "LastUpdatedBy": {
                get: function() {
                    context["field"] = "LastUpdatedBy";
                    context["metadata"] = (objectMetadata ? objectMetadata["LastUpdatedBy"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.LastUpdatedBy, context);
                },
                set: function(val) {
                    setterFunctions['LastUpdatedBy'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "CreatedDateTime": {
                get: function() {
                    context["field"] = "CreatedDateTime";
                    context["metadata"] = (objectMetadata ? objectMetadata["CreatedDateTime"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.CreatedDateTime, context);
                },
                set: function(val) {
                    setterFunctions['CreatedDateTime'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "LastUpdatedDateTime": {
                get: function() {
                    context["field"] = "LastUpdatedDateTime";
                    context["metadata"] = (objectMetadata ? objectMetadata["LastUpdatedDateTime"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.LastUpdatedDateTime, context);
                },
                set: function(val) {
                    setterFunctions['LastUpdatedDateTime'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "SoftDeleteFlag": {
                get: function() {
                    context["field"] = "SoftDeleteFlag";
                    context["metadata"] = (objectMetadata ? objectMetadata["SoftDeleteFlag"] : null);
                    return voltmx.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.SoftDeleteFlag, context);
                },
                set: function(val) {
                    setterFunctions['SoftDeleteFlag'].call(this, val, privateState);
                },
                enumerable: true,
            },
        });

        //converts model object to json object.
        this.toJsonInternal = function() {
            return Object.assign({}, privateState);
        };

        //overwrites object state with provided json value in argument.
        this.fromJsonInternal = function(value) {
            privateState.card_id = value ? (value["card_id"] ? value["card_id"] : null) : null;
            privateState.space_id = value ? (value["space_id"] ? value["space_id"] : null) : null;
            privateState.card_number = value ? (value["card_number"] ? value["card_number"] : null) : null;
            privateState.expiry = value ? (value["expiry"] ? value["expiry"] : null) : null;
            privateState.card_type = value ? (value["card_type"] ? value["card_type"] : null) : null;
            privateState.available_balance = value ? (value["available_balance"] ? value["available_balance"] : null) : null;
            privateState.credit_limit = value ? (value["credit_limit"] ? value["credit_limit"] : null) : null;
            privateState.status = value ? (value["status"] ? value["status"] : null) : null;
            privateState.CreatedBy = value ? (value["CreatedBy"] ? value["CreatedBy"] : null) : null;
            privateState.LastUpdatedBy = value ? (value["LastUpdatedBy"] ? value["LastUpdatedBy"] : null) : null;
            privateState.CreatedDateTime = value ? (value["CreatedDateTime"] ? value["CreatedDateTime"] : null) : null;
            privateState.LastUpdatedDateTime = value ? (value["LastUpdatedDateTime"] ? value["LastUpdatedDateTime"] : null) : null;
            privateState.SoftDeleteFlag = value ? (value["SoftDeleteFlag"] ? value["SoftDeleteFlag"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(Cards);

    //Create new class level validator object
    BaseModel.Validator.call(Cards);

    var registerValidatorBackup = Cards.registerValidator;

    Cards.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(Cards.isValid(this, propName, val)) {
                    return setterBackup.apply(null, arguments);
                } else {
                    throw Error("Validation failed for " + propName + " : " + val);
                }
            }
            setterFunctions[arguments[0]].changed = true;
        }
        return registerValidatorBackup.apply(null, arguments);
    }

    //Extending Model for custom operations
    var relations = [];

    Cards.relations = relations;

    Cards.prototype.isValid = function() {
        return Cards.isValid(this);
    };

    Cards.prototype.objModelName = "Cards";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    Cards.registerProcessors = function(options, successCallback, failureCallback) {

        if(!options) {
            options = {};
        }

        if(options && ((options["preProcessor"] && typeof(options["preProcessor"]) === "function") || !options["preProcessor"])) {
            preProcessorCallback = options["preProcessor"];
        }

        if(options && ((options["postProcessor"] && typeof(options["postProcessor"]) === "function") || !options["postProcessor"])) {
            postProcessorCallback = options["postProcessor"];
        }

        function metaDataSuccess(res) {
            objectMetadata = voltmx.mvc.util.ProcessorUtils.convertObjectMetadataToFieldMetadataMap(res);
            successCallback();
        }

        function metaDataFailure(err) {
            failureCallback(err);
        }

        voltmx.mvc.util.ProcessorUtils.getMetadataForObject("SplitPayStorageObjSvc", "Cards", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    Cards.clone = function(objectToClone) {
        var clonedObj = new Cards();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return Cards;
});