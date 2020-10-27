/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-12 20:44:17
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-27 15:59:07
 */
// @Author: vancece
// @Time: 2020/9/12 14:16
// @ChangeTime: 2020/9/12 14:16
// @Declaration: 通过传入的gid更改其status为2,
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
            // console.log(targetResult);
            if (targetResult.ownerWxid !== wxContext.OPENID) {
                console.warn("用户试图更新不属于他的数据");
                return 'no';
            }

            //2.进行数据的更新
            target.update({
                data: {
                    status: 2
                }
            });
            console.log("数据更新成功");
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
            // console.log(targetResult);
            if (targetResult.ownerWxid !== wxContext.OPENID) {
                console.warn("用户试图更新不属于他的数据");
                return 'no';
            }

            //2.进行数据的更新
            target.update({
                data: {
                    status: 2
                }
            });
            console.log("数据更新成功");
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
