// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\getTime\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/22 23:54
// * @LastChangeTime: 23:54
// * @Declaration: 获取当前时间
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
	const n = Date.now() + 8 * 3600000;
	const date = new Date(n);
	// const Y = date.getFullYear() + '年';
	// const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
	// const D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate() + '日';
	const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
	const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
	const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
	const Y = date.getFullYear() + '年';
	const M = (date.getMonth() + 1) + '月';
	const D = date.getDate() + '日';
	// const h = date.getHours() + ':';
	// const m = date.getMinutes() + ':';
	// const s = date.getSeconds();
	// console.log("当前时间", (Y + M + D + " " + h + m + s));
	return {
		time: (Y + M + D + " " + h + m + s),
		timeStamp: Date.now()
	}
}
