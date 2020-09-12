/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-16 16:13:50
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-12 10:25:22
 */
Component({
    options: {
        styleIsolation: "apply-shared"
    },
    properties: {
        menus: {
            type: Array,
            value: [],
        }
    },
    data: {
        TabCur: 0,
        scrollLeft:0
    },
    methods: {
        tabSelect(e) {
            this.setData({
                TabCur: e.currentTarget.dataset.id,
                scrollLeft: (e.currentTarget.dataset.id-1)*60
            });
            // * @FileName: nav-bar
            // * @FilePath: I:\WeiXin\ershougou\demo02\components\nav-bar\nav-bar.js
            // * @Author: vancece
            // * @Email: vancece@outlook.com
            // * @CreatedTime: 2020/8/16 16:37
            // * @LastChangeTime: 16:37
            // * @Declaration:调用父函数tap，传入参数：被点击的menus.id
            this.triggerEvent('taped', {target:e.currentTarget.dataset.target})
        }
    }
});
