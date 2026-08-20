define("flxSpace", function() {
    return function(controller) {
        var flxSpace = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_NONE,
            "clipBounds": false,
            "height": "80dp",
            "id": "flxSpace",
            "isVisible": true,
            "layoutType": voltmx.flex.FLOW_HORIZONTAL,
            "left": "0dp",
            "isModalContainer": false,
            "skin": "CopyslFbox0gfddd3a8d70d4f",
            "top": "0dp",
            "width": "100%",
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxSpace.setDefaultUnit(voltmx.flex.DP);
        var flxName = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
            "centerY": "40%",
            "clipBounds": false,
            "id": "flxName",
            "isVisible": true,
            "layoutType": voltmx.flex.FLOW_VERTICAL,
            "left": "5%",
            "isModalContainer": false,
            "skin": "slFbox",
            "top": "0dp",
            "width": "70%",
            "zIndex": 1,
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxName.setDefaultUnit(voltmx.flex.DP);
        var lblSpaceName = new voltmx.ui.Label({
            "id": "lblSpaceName",
            "isVisible": true,
            "left": "0dp",
            "skin": "Copysknlblwhite0b549827bdaba46",
            "text": "Downtown Apartment",
            "textStyle": {
                "letterSpacing": 0,
                "strikeThrough": false
            },
            "top": "7dp",
            "width": voltmx.flex.USE_PREFERRED_SIZE,
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "textCopyable": false
        });
        var lblMembers = new voltmx.ui.Label({
            "id": "lblMembers",
            "isVisible": true,
            "left": "0dp",
            "skin": "CopydefLabel0fb1d2c3b1cc14f",
            "text": "5 members",
            "textStyle": {
                "letterSpacing": 0,
                "strikeThrough": false
            },
            "top": "7dp",
            "width": voltmx.flex.USE_PREFERRED_SIZE,
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "textCopyable": false
        });
        flxName.add(lblSpaceName, lblMembers);
        var flxSettings = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_NONE,
            "clipBounds": false,
            "height": "70dp",
            "id": "flxSettings",
            "isVisible": true,
            "layoutType": voltmx.flex.FLOW_HORIZONTAL,
            "left": "0dp",
            "isModalContainer": false,
            "skin": "slFbox",
            "top": "0dp",
            "width": "70dp",
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxSettings.setDefaultUnit(voltmx.flex.DP);
        var imgSettings = new voltmx.ui.Image2({
            "centerY": "50%",
            "height": "100%",
            "id": "imgSettings",
            "isVisible": true,
            "left": "0dp",
            "skin": "slImage",
            "src": "welcome_icon2.png",
            "top": "0dp",
            "width": "100%",
            "zIndex": 1
        }, {
            "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {});
        flxSettings.add(imgSettings);
        flxSpace.add(flxName, flxSettings);
        return flxSpace;
    }
})