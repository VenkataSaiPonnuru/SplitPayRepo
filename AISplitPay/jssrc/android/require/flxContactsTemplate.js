define("flxContactsTemplate", function() {
    return function(controller) {
        var flxContactsTemplate = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_NONE,
            "clipBounds": false,
            "height": "50dp",
            "id": "flxContactsTemplate",
            "isVisible": true,
            "layoutType": voltmx.flex.FREE_FORM,
            "left": "0dp",
            "isModalContainer": false,
            "skin": "slFbox",
            "top": "0dp",
            "width": "100%",
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxContactsTemplate.setDefaultUnit(voltmx.flex.DP);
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
            "src": "konymp_user_image_1.png",
            "width": "100%",
            "zIndex": 1
        }, {
            "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {});
        flxImage.add(imgUser);
        var lblHeader = new voltmx.ui.Label({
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
        var lblSubHeader = new voltmx.ui.Label({
            "id": "lblSubHeader",
            "isVisible": true,
            "left": "17.50%",
            "skin": "Copykonymplistsubheader",
            "text": "+1 - 586-917-3612",
            "textStyle": {
                "letterSpacing": 0,
                "strikeThrough": false
            },
            "top": "50%",
            "width": "64%",
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_TOP_LEFT,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "textCopyable": false
        });
        var imgArrow = new voltmx.ui.Image2({
            "centerY": "50%",
            "height": "50px",
            "id": "imgArrow",
            "isVisible": true,
            "right": "4%",
            "skin": "CopyCopyslImage",
            "src": "checkbox_inactive_1.png",
            "width": "30px",
            "zIndex": 1
        }, {
            "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {});
        flxContactsTemplate.add(flxImage, lblHeader, lblSubHeader, imgArrow);
        return flxContactsTemplate;
    }
})