define({ 

  //Type your controller code here 

  navigateToCardSuccess: function(){
    voltmx.application.openURL("https://www.android.com/payapp/");
    voltmx.timer.schedule("successTimer", function() {
      var ntf = new voltmx.mvc.Navigation("frmSuccess");
      ntf.navigate();
    }, 3, false);
  }

});