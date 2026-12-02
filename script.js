const form = document.getElementById("registration-form");
const submitButton = form.querySelector('button[type="submit"]');
const listElement = document.getElementById("list");
const totalElement = document.getElementById("total");

let isSubmitting = false;

function loadList() {
    return JSON.parse(localStorage.getItem("registrations")) || [];
}

function showList() {
    const registrations = loadList();
    totalElement.textContent = registrations.length;
    listElement.innerHTML = "";

    registrations.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item.name + "（" + item.grade + "）";
        listElement.appendChild(li);
    });
}

showList();

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (isSubmitting) {
        return;
    }

    const name = document.getElementById("name").value.trim();
    const studentId = document.getElementById("student-id").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const grade = document.getElementById("grade").value;
    const remark = document.getElementById("remark").value.trim();

    if (name.length === 0) {
        alert("姓名不能为空，也不能只输入空格！");
        return;
    }

    if (!studentId || !phone || !grade) {
        alert("请填写所有必填信息！");
        return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert("请输入有效的中国大陆手机号码！");
        return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "正在提交...";

    setTimeout(function () {
        try {
            const registrations = loadList();

            const exists = registrations.some(function (item) {
                return item.studentId === studentId;
            });

            if (exists) {
                alert("这个学号已经报过名了！");
                return;
            }

            registrations.push({ name, studentId, phone, grade, remark });
            localStorage.setItem("registrations", JSON.stringify(registrations));

            showList();
            alert("报名成功！欢迎参加校园编程交流会。");
            form.reset();
        } catch (error) {
            console.error("报名处理失败：", error);
            alert("处理报名时出现问题，请重试。");
        } finally {
            isSubmitting = false;
            submitButton.disabled = false;
            submitButton.textContent = "提交报名";
        }
    }, 2000);
});