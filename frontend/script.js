//查询学生
const btn = document.getElementById('searchBtn');
const input = document.getElementById('studentId');
const result = document.getElementById('result');

//添加学生
const addStudentBtn = document.getElementById("addStudentBtn")
const addStudentId = document.getElementById("addStudentId");
const addStudentName = document.getElementById("addStudentName");
const addStudentAge = document.getElementById("addStudentAge");
const addResult = document.getElementById("addResult");

//修改学生
const updateStudentBtn = document.getElementById("updateStudentBtn")
const updateStudentId = document.getElementById("updateStudentId");
const updateStudentName = document.getElementById("updateStudentName");
const updateStudentAge = document.getElementById("updateStudentAge");
const updateResult = document.getElementById("updateResult");

//删除学生
const deleteStudentBtn = document.getElementById("deleteStudentBtn")
const deleteStudentId = document.getElementById("deleteStudentId");
const deleteResult = document.getElementById("deleteResult");

// 学生列表
const loadStudentBtn = document.getElementById("loadStudentBtn");
const studentTableBody = document.getElementById("studentTableBody");
const listResult = document.getElementById("listResult");

//生成表格数据
function renderStudents(students){
        //清楚旧数据
        studentTableBody.innerHTML = "";

        // 遍历学生数组
        students.forEach(function(student) {

            const row = document.createElement("tr");

            const id = document.createElement("td");
            const name = document.createElement("td");
            const age = document.createElement("td");

            id.textContent = student.student_id;
            name.textContent = student.name;
            age.textContent = student.age;

            row.appendChild(id);
            row.appendChild(name);
            row.appendChild(age);

            studentTableBody.appendChild(row);

        });

        // 显示加载结果
        listResult.textContent = students.length === 0
            ? "暂无学生数据"
            : `成功加载 ${students.length} 名学生`;  
}
// 获取所有学生
async function loadStudents() {

    try {

        // 发送 GET 请求
        const response = await fetch(
            "http://127.0.0.1:8000/students/all"
        );

        if (!response.ok) {
            throw new Error(`查询失败，状态码：${response.status}`);
        }

        // 获取学生数组
        const students = await response.json();

        // 生成数据
        renderStudents(students)

    } catch (error) {

        console.error("获取学生列表失败：", error);
        listResult.textContent = error.message;

    }

}

//查询按键
btn.addEventListener("click",async function(){

    const id = input.value.trim();
    if (!id){
        result.textContent = "请输入学生学号！";
        return;
    }
        try {

        const response = await fetch(
            `http://127.0.0.1:8000/students/${id}`
        );
        //200-299：TRUE，其他：FALSE
        if (!response.ok) {
            throw new Error(`未找到学号为 ${id} 的学生 (状态码: ${response.status})`);
        }

        const data = await response.json();
        

        if (data && data.name) {
            result.textContent = `查询成功！学号：${data.student_id}，姓名：${data.name}，年龄：${data.age}`;
        } else {
            result.textContent = "未查询到该学生的有效数据";
        }
    } catch (error) {

        console.error("请求失败：", error);
        result.textContent = error.message || "请求失败，请检查后端服务是否正常运行！";

    }

})

//添加按键

addStudentBtn.addEventListener("click", async function() {

    const id = addStudentId.value.trim();
    const name = addStudentName.value.trim();
    const ageText = addStudentAge.value.trim();

    // 输入校验
    if (!id) {
        addResult.textContent = "没有输入学号";
        return;
    }

    if (!name) {
        addResult.textContent = "没有输入姓名";
        return;
    }

    if (!ageText) {
        addResult.textContent = "没有输入年龄";
        return;
    }

    const age = Number(ageText);

    if (!Number.isInteger(age) || age <= 0 || age > 110) {
        addResult.textContent = "年龄必须是1到110之间的整数";
        return;
    }

    // 构造学生对象
    const studentData = {
        student_id: id,
        name: name,
        age: age
    };

    try {
        // 发送 POST 请求
        const response = await fetch(
            `http://127.0.0.1:8000/students`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            }
        );

        // 解析后端返回的数据
        const data = await response.json();

        // 判断请求是否成功
        if (!response.ok) {
            const message = typeof data.detail === "string"
                ? data.detail
                : `添加失败，状态码：${response.status}`;

            throw new Error(message);
        }

        // 显示添加结果
        addResult.textContent =
            `${data.message} 学号：${studentData.student_id}，姓名：${studentData.name}，年龄：${studentData.age}`;
        await loadStudents();
    } catch (error) {
        console.error("添加失败：", error);
        addResult.textContent = error.message || "请求失败，请检查后端服务！";
    }

});

//修改按钮
updateStudentBtn.addEventListener("click", async function() {

    const id = updateStudentId.value.trim();
    const name = updateStudentName.value.trim();
    const ageText = updateStudentAge.value.trim();

    // 输入校验
    if (!id) {
        updateResult.textContent = "没有输入学号";
        return;
    }

    if (!name) {
        updateResult.textContent = "没有输入姓名";
        return;
    }

    if (!ageText) {
        updateResult.textContent = "没有输入年龄";
        return;
    }

    const age = Number(ageText);

    if (!Number.isInteger(age) || age <= 0 || age > 110) {
        updateResult.textContent = "年龄必须是1到110之间的整数";
        return;
    }

    // 构造学生对象
    const updateData = {
        name: name,
        age: age
    };

    try {
        // 发送 PUT 请求
        const response = await fetch(
            `http://127.0.0.1:8000/students/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updateData)
            }
        );

        // 解析后端返回的数据
        const data = await response.json();

        // 判断请求是否成功
        if (!response.ok) {
            const message = typeof data.detail === "string"
                ? data.detail
                : `修改失败，状态码：${response.status}`;

            throw new Error(message);
        }

        // 显示修改结果
        updateResult.textContent =
            `${data.message} 学号：${id}，姓名：${updateData.name}，年龄：${updateData.age}`;
        await loadStudents();
    } catch (error) {
        console.error("修改失败：", error);
        updateResult.textContent = error.message || "请求失败，请检查后端服务！";
    }

});

//删除按钮
deleteStudentBtn.addEventListener("click", async function() {

    const id =deleteStudentId.value.trim();

    // 输入校验
    if (!id) {
        deleteResult.textContent = "没有输入学号";
        return;
    }

    // 删除前确认
    if (!confirm(`确定要删除学号为 ${id} 的学生吗？`)) {
        return;
    }

    try {
        // 发送DELETE 请求
        const response = await fetch(
            `http://127.0.0.1:8000/students/${id}`,
            {
                method: "DELETE"
            }
        );

        // 解析后端返回的数据
        const data = await response.json();

        // 判断请求是否成功
        if (!response.ok) {
            const message = typeof data.detail === "string"
                ? data.detail
                : `删除失败，状态码：${response.status}`;

            throw new Error(message);
        }

        // 显示删除结果
        deleteResult.textContent =
            `学号：${id}${data.message} `;
        await loadStudents();

    } catch (error) {
        console.error("删除失败：", error);
        deleteResult.textContent = error.message || "请求失败，请检查后端服务！";
    }

});
//刷新按钮
loadStudentBtn.addEventListener("click",loadStudents)

//打开自动加载一次
loadStudents();
// const student={
//     student_id:"S001",
//     name:"张三",
//     age:20
// };
// console.log(student.student_id);
// console.log(student.name);
// console.log(student.age);
// const JsonData =JSON.stringify(student);
// console.log(JsonData);
// const StudentData = JSON.parse(JsonData);
// console.log(StudentData.name);



// console.log("开始执行");
// setTimeout(function(){
//     console.log("2秒后执行");
// },2000);
// console.log("继续执行");

// const promise = new Promise(function(resolve, reject) {

//     setTimeout(function() {
//         resolve("学生数据获取成功！")

// },2000)});
// promise.then(function(data){
//     console.log(data);
// })

// //异步函数
// async function testAsync(){
//     const message = await promise;
//     console.log(message);
// }
// testAsync();

// async function testFetch() {

//     try {

//         const response = await fetch(
//             "http://127.0.0.1:8000/students/S003"
//         );

//         const data = await response.json();
//         console.log(data.name);
//         console.log(data.age);

//     } catch (error) {

//         console.log("请求失败：", error);

//     }

// }

// testFetch();