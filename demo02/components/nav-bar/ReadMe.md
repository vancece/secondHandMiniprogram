   !!!!!!!!!!!父组件调用方式(绑定tap函数)!!!!!!!!!!!!!!
   
        <nav-bar class="component" menus="{{menus}}" bind:tap ="tap"></nav-bar>


   !!!!!!!!!!!!父组件对应tap js代码!!!!!!!!!!!!
   
                tap: function (e) {
                        var target = e.detail.target;
                        if (!e.detail.target) {
                            console.log("und");
                        } else {
                            console.log(target);
                            //函数正文
                
                        }
                    }
