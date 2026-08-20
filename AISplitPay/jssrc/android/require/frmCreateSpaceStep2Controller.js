define("userfrmCreateSpaceStep2Controller", {
    //Type your controller code here 
    onNavigate: function(params) {
        this.view.btnWhatsApp.onClick = this.openWhatsApp;
        this.view.btnEmail.onClick = this.sendEmail;
        this.view.btnCopyLink.onClick = this.copyLink;
    },
    openWhatsApp: function() {
        let senderName = gblSpaceObject.spaceCreatedBy;
        let spaceName = gblSpaceObject.spaceName;
        let inviteLink = "https://harlequin-caresse-89.tiiny.site";
        let fullMessage = `You're invited! *${senderName}* is using AI SplitPay to make sharing expenses easier, and they want you to join the *"${spaceName}"* Space.

Join the group here:
${inviteLink}`;
        let encodedMessage = encodeURIComponent(fullMessage);
        var url = "whatsapp://send?text=" + encodedMessage;
        try {
            voltmx.application.openURL(url);
        } catch (err) {
            // Handle error, e.g., WhatsApp is not installed
            alert("Could not open WhatsApp. Please ensure it is installed on your device.");
            voltmx.print("Error opening WhatsApp URL: " + JSON.stringify(err));
        }
    },
    sendEmail: function() {
        // Define the email parameters
        let inviteLink = "aisplitpay://com.hcl.AISplitPay/?fromInvitePage=true&spaceId=" + gblSpaceObject.spaceId;
        this.sendStyledInviteEmail(gblSpaceObject.spaceCreatedBy, gblSpaceObject.spaceName, encodeURIComponent(inviteLink));
    },
    copyLink: function() {
        let inviteLink = "https://harlequin-caresse-89.tiiny.site";
        copyText(inviteLink);
        let toast = new voltmx.ui.Toast({
            "text": "Space invitation link copied to clipboard successfully!",
            "duration": constants.TOAST_LENGTH_SHORT
        });
        toast.show();
    },
    /**
     * Composes and opens a styled HTML invitation email in the device's native client.
     * @param {string} senderName - The name of the person sending the invite.
     * @param {string} spaceName - The name of the Space.
     * @param {string} recipientEmail - The email address of the recipient.
     * @param {string} inviteLink - The unique deep link for the invitation.
     */
    sendStyledInviteEmail: function(senderName, spaceName, inviteLink) {
        // --- Dynamic Content ---
        var to = [];
        var subject = senderName + " invited you to the \"" + spaceName + "\" Space on AI SplitPay!";
        // --- HTML Email Template ---
        // NOTE: You must host your images on a public server and replace the URLs.
        var logoUrl = "https://i.postimg.cc/g04sfqLS/logo.png"; // Replace with your actual hosted logo URL
        var heroImageUrl = "https://i.postimg.cc/Fssrvh6T/heroimage.png"; // Replace with your actual hosted hero image URL
        var htmlTemplate = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>You're Invited!</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0D0F1C; font-family: Arial, sans-serif;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%">
    <tr>
      <td style="padding: 20px 0 30px 0;" align="center">
        <img src="%%LOGO_URL%%" alt="AI SplitPay Logo" width="150" style="display: block;" />
      </td>
    </tr>
    <tr>
      <td align="center" style="padding: 0 20px;">
        <table border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #1A1D2E; border-radius: 8px; color: #FFFFFF;">
          <tr>
            <td align="center" style="padding: 40px 30px 30px 30px;">
              <img src="%%HERO_IMAGE_URL%%" alt="App Screens" width="540" style="display: block; border-radius: 8px; margin-bottom: 30px;" />
              <h1 style="font-size: 24px; margin: 0;">%%SENDER_NAME%% invited you!</h1>
              <p style="font-size: 16px; margin: 10px 0 30px 0; color: #CCCCCC;">to join the "%%SPACE_NAME%%" Space on AI SplitPay.</p>
              <p style="font-size: 16px; line-height: 24px; color: #CCCCCC;">AI SplitPay ends the awkwardness of shared expenses by using smart virtual cards to split costs in real-time. No more "you owe me" texts.</p>
              <table border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="background-color: #10B981; border-radius: 8px;">
                    <a href="%%INVITE_LINK%%" target="_blank" style="font-size: 18px; font-weight: bold; color: #FFFFFF; text-decoration: none; display: inline-block; padding: 15px 35px; border-radius: 8px;">Join the Space</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 30px; background-color: #0D0F1C; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #888888;">Your security is our priority. AI SplitPay uses Plaid to securely link your bank account.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px; text-align: center; font-size: 12px; color: #888888;">
        © 2025 AI SplitPay Inc. | Plano, TX
      </td>
    </tr>
  </table>
</body>
</html>`;
        // --- Replace Placeholders in the Template ---
        var body = htmlTemplate.replace(/%%SENDER_NAME%%/g, senderName).replace(/%%SPACE_NAME%%/g, spaceName).replace(/%%INVITE_LINK%%/g, inviteLink).replace(/%%LOGO_URL%%/g, logoUrl).replace(/%%HERO_IMAGE_URL%%/g, heroImageUrl);
        // --- Call the VoltMX API ---
        try {
            // We pass empty cc and bcc arrays as they are not needed for this invite.
            voltmx.phone.openEmail(to, [], [], subject, body, true); // true for HTML body
            voltmx.print("Native email client opened successfully for invite.");
        } catch (err) {
            alert("Error opening email client: " + JSON.stringify(err));
            voltmx.print("Error sending invite: " + JSON.stringify(err));
        }
    }
});
define("frmCreateSpaceStep2ControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_c8a16b827e46466b8377c58ae65de3fa: function AS_Button_c8a16b827e46466b8377c58ae65de3fa(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCreateSpaceStep3"
        });
        ntf.navigate();
    },
    AS_Button_ie09ad22d8df4e56908cf94f2def9a97: function AS_Button_ie09ad22d8df4e56908cf94f2def9a97(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    }
});
define("frmCreateSpaceStep2Controller", ["userfrmCreateSpaceStep2Controller", "frmCreateSpaceStep2ControllerActions"], function() {
    var controller = require("userfrmCreateSpaceStep2Controller");
    var controllerActions = ["frmCreateSpaceStep2ControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
