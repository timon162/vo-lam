$("#id-form-login").submit(function (e) {
    e.preventDefault();
    let gmail = $("#id-email").val();
    let password = $("#id-password").val();
    var isChecked = $("#remember").is(":checked") ? 1 : 0;

    $postData = {
        email: gmail,
        password: password,
        isChecked: isChecked,
    };
    if (!password || !gmail) {
        alert("Chưa nhập Email hoặc Mật khẩu");
    } else {
        $.ajax({
            url: "/postlogin",
            method: "POST",
            data: $postData,
            headers: {
                "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
                Accept: "application/json",
            },
            success: function (res) {
                alert(res.data.mess);
            },
            error: function (msg) {
                let errors = msg.responseJSON.errors;
                for (let field in errors) {
                    alert(errors[field][0]);
                }
            },
        });
    }
});
