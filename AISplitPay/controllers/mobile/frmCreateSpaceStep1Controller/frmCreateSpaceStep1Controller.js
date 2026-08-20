define({ 

  onNavigate: function(params){
    let scopeObj = this;
    for (let i = 1; i <= 16; i++) {
      scopeObj.view["flxIcon"+i].onClick = function(){
        scopeObj.selectSpaceIcon(i);
      };
    }
  },


  selectSpaceIcon: function(num){
    let scopeObj = this;
    for (let i = 1; i <= 16; i++) {
      if(i === num){
        scopeObj.view["imgTick"+i].isVisible = true;
        gblSpaceIcon = scopeObj.view["img"+i].src;
      }else
        scopeObj.view["imgTick"+i].isVisible = false;
    }//for
  }

});