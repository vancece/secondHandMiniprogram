// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\getProcessedCommentDataByGoods_id\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/23 16:05
// * @LastChangeTime: 16:05
// * @Declaration: 获取加工后的数据，返回对象包含data
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database()
// 云函数入口函数
exports.main = async (event) => {
    let involvedUserDataBox = {};
    //引入这个是为了方便获得长度，进行for循环
    let involvedOpenidBox = [];
    //熟数据
    let cookedData = {};
    try {
        //1.获取生数据
        let rawData = await db.collection('goods').doc(event._id).get();
        rawData = rawData.data;
        await db.collection('goods').doc(event._id).update({
            data: {
                comment: [
                    {
                        "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
                        "message": "大爷在这儿",
                        "time": "2020年8月17日14点52分",
                        "response": [
                            {
                                "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
                                "message": "爸爸好",
                                "time": "2020年8月17日14点52分",
                                "secondResponse": [
                                    {
                                        "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
                                        "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
                                        "message": "不 我是你大爷",
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        })
        //2.初始化involvedUserDataBox的openid层
        // {
        //     "openid": {}
        // }
        for (let i = 0; i < rawData.comment.length; i++) {
            let commentObj = rawData.comment[i];
            //如果openid不在involvedUserDataBox中
            console.log("第一层检测到",commentObj.commenterOpenid);
            if (!involvedUserDataBox.hasOwnProperty(commentObj.commenterOpenid)) {
                console.log("不在数据中，加入")
                //就放进去
                involvedUserDataBox[commentObj.commenterOpenid] = {};
                involvedOpenidBox.push(commentObj.commenterOpenid)
            }
            //下一层，检查response里面的
            for (let j = 0; j < commentObj.response.length; j++) {
                let responseObj = commentObj.response[j]
                console.log("第二层检测到",responseObj.responderOpenid);
                if (!involvedUserDataBox.hasOwnProperty(responseObj.responderOpenid)) {
                    console.log("不在数据中，加入")
                    //就放进去
                    involvedUserDataBox[responseObj.responderOpenid] = {};
                    involvedOpenidBox.push(responseObj.responderOpenid)
                }
                //下一层，检查secondResponse里面的
                console.log(responseObj)
                console.log(responseObj.secondResponse)
                for (let k = 0; k < responseObj.secondResponse.length; k++) {
                    let secondResponseObj = responseObj.secondResponse[k];
                    console.log("第三层检测到", secondResponseObj.responderOpenid);
                    if (!involvedUserDataBox.hasOwnProperty(secondResponseObj.responderOpenid)) {
                        console.log("不在数据中，加入")
                        //就放进去
                        involvedUserDataBox[secondResponseObj.responderOpenid] = {};
                        involvedOpenidBox.push(secondResponseObj.responderOpenid)
                    }
                }
            }
        }

        console.log("初始化完成")
        console.log(involvedUserDataBox);
        console.log(involvedOpenidBox);

        //二，进行数据的获取
        cloud.callFunction({
            name: 'getUserDataByArray',
            data: {
                arrayData: involvedOpenidBox
            }
        }).then((res)=>{
            console.log("接收到返回数据");
            console.log(res.result.targetUserData.data);
            //根据返回的数据生成对象数据
            let targetUserDataObj = {}
            for (let i = 0; i < res.result.targetUserData.data.length; i++) {
                targetUserDataObj[res.result.targetUserData.data[i].openid] = res.result.targetUserData.data[i];
            }
            console.log("根据返回的数据生成对象数据");
            console.log(targetUserDataObj);
            //进行生数据的加工
            cookedData = rawData;
            //加工最外层
            console.log("加工数据")
            for (let i = 0; i < cookedData.comment.length; i++) {
                let comment = cookedData.comment[i];
                cookedData.comment[i]['username'] = targetUserDataObj[cookedData.comment[i].commenterOpenid].username;
                cookedData.comment[i]['identified'] = targetUserDataObj[cookedData.comment[i].commenterOpenid].identified;
                cookedData.comment[i]['imageUrl'] = targetUserDataObj[cookedData.comment[i].commenterOpenid].imageUrl;
                //第二层数据加工
                for (let j = 0; j < comment.response.length; j++) {
                    let response = comment.response[j];
                    cookedData.comment[i].response[j]['imageUrl'] = targetUserDataObj[cookedData.comment[i].response[j].responderOpenid].imageUrl;
                    cookedData.comment[i].response[j]['username'] = targetUserDataObj[cookedData.comment[i].response[j].responderOpenid].username;
                    cookedData.comment[i].response[j]['identified'] = targetUserDataObj[cookedData.comment[i].response[j].responderOpenid].identified;
                    //第三层
                    for (let k = 0; k < response.secondResponse.length; k++) {
                        cookedData.comment[i].response[j].secondResponse[k]['username'] = targetUserDataObj[cookedData.comment[i].response[j].secondResponse[k].responderOpenid].username;
                        cookedData.comment[i].response[j].secondResponse[k]['identified'] = targetUserDataObj[cookedData.comment[i].response[j].secondResponse[k].responderOpenid].identified;
                        cookedData.comment[i].response[j].secondResponse[k]['imageUrl'] = targetUserDataObj[cookedData.comment[i].response[j].secondResponse[k].responderOpenid].imageUrl;
                    }
                }
            }
            console.log("数据烹饪完毕")
            console.log(cookedData);
            return {
                data: cookedData
            }
        })
    } catch (e) {
        console.error(e);
        return {}
    }
}
