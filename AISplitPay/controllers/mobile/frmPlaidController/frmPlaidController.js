define({ 

  //Type your controller code here 
  onNavigate: function(params){
    this.view.btnLinkWithPlaid.onClick = this.plaidFlow;
  },

  plaidFlow: function(){
    var ntf = new voltmx.mvc.Navigation("frmLogin");
    ntf.navigate();
    alert("You’ve successfully signed up with AI SplitPay! Please proceed to log in.");
  }

});