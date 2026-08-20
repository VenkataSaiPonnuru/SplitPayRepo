define("flxTransactionDetails", function() {
    return function(controller) {
        var flxTransactionDetails = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_NONE,
            "clipBounds": false,
            "height": "50dp",
            "id": "flxTransactionDetails",
            "isVisible": true,
            "layoutType": voltmx.flex.FREE_FORM,
            "left": "0dp",
            "isModalContainer": false,
            "skin": "CopyslFbox0gfddd3a8d70d4f",
            "top": "0dp",
            "width": "100%",
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxTransactionDetails.setDefaultUnit(voltmx.flex.DP);
        var flxImage = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_NONE,
            "centerY": "50%",
            "clipBounds": true,
            "height": "90px",
            "id": "flxImage",
            "isVisible": true,
            "layoutType": voltmx.flex.FREE_FORM,
            "left": "3%",
            "isModalContainer": false,
            "skin": "CopykonymplistImageRound",
            "width": "90px",
            "zIndex": 1,
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxImage.setDefaultUnit(voltmx.flex.DP);
        var imgUser = new voltmx.ui.Image2({
            "centerX": "50%",
            "centerY": "50%",
            "height": "100%",
            "id": "imgUser",
            "isVisible": true,
            "skin": "CopyCopyslImage",
            "src": "option2.png",
            "width": "100%",
            "zIndex": 1
        }, {
            "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {});
        flxImage.add(imgUser);
        var lblHeader = new voltmx.ui.Label({
            "centerY": "50%",
            "id": "lblHeader",
            "isVisible": true,
            "left": "17.50%",
            "skin": "Copysknlblwhite0b549827bdaba46",
            "text": "Venkata Sai P",
            "textStyle": {
                "letterSpacing": 0,
                "strikeThrough": false
            },
            "top": "15%",
            "width": voltmx.flex.USE_PREFERRED_SIZE,
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "textCopyable": false
        });
        var lblAmount = new voltmx.ui.Label({
            "centerY": "50%",
            "id": "lblAmount",
            "isVisible": true,
            "right": "4%",
            "skin": "sknLblLink",
            "text": "$12345 +",
            "textStyle": {
                "letterSpacing": 0,
                "strikeThrough": false
            },
            "width": "40%",
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_RIGHT,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "textCopyable": false
        });
        flxTransactionDetails.add(flxImage, lblHeader, lblAmount);
        return flxTransactionDetails;
    }
})