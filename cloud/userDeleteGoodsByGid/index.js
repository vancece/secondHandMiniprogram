/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-12 20:44:17
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-27 15:58:52
 */
// @Author: vancece
// @Time: 2020/9/12 18:34
// @ChangeTime: 2020/9/12 18:34
// @Declaration: 通过用户传入的gid将指定的goods删除
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    if(event.status==2)
    {
        const wxContext = cloud.getWXContext();
        const db = cloud.database();
        console.log("参数gid" + event.gid);
        try {
            //1.进行检查否是是属于该用户的商品，才有权限更改商品的状态
            let target = await db.collection('hire-goods').doc(event.gid);
            let targetResult = await target.get();
            targetResult = targetResult.data;
            // console.log("从数据库获取的数据是");
            console.log(targetResult);
            if (targetResult.ownerWxid !== wxContext.OPENID) {
                console.warn("用户试图删除不属于他的数据");
                return 'no';
            }

            //2.进行数据的更新，文件的删除
            console.log("删除文件");
            console.log(targetResult.picturesUrl);
            cloud.deleteFile({
                fileList: targetResult.picturesUrl
            });
            target.remove();
            console.log("数据删除成功");
            return 'ok';


            } catch (err) {
                console.error(err);
            }
    }
    else
    {
        const wxContext = cloud.getWXContext();
        const db = cloud.database();
        console.log("参数gid" + event.gid);
        try {
            //1.进行检查否是是属于该用户的商品，才有权限更改商品的状态
            let target = await db.collection('goods').doc(event.gid);
            let targetResult = await target.get();
            targetResult = targetResult.data;
            // console.log("从数据库获取的数据是");
            console.log(targetResult);
            if (targetResult.ownerWxid !== wxContext.OPENID) {
                console.warn("用户试图删除不属于他的数据");
                return 'no';
            }
    
            //2.进行数据的更新，文件的删除
            console.log("删除文件");
            console.log(targetResult.picturesUrl);
            cloud.deleteFile({
                fileList: targetResult.picturesUrl
            });
            target.remove();
            console.log("数据删除成功");
            return 'ok';
    
    
        } catch (err) {
            console.error(err);
        }
    }
    
    // return {
    //     event,
    //     openid: wxContext.OPENID,
    //     appid: wxContext.APPID,
    //     unionid: wxContext.UNIONID,
    // }
}
