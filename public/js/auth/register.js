$("#id-form-register").submit(function (e) {
    e.preventDefault();
    let gmail = $("#id-email").val();
    let password = $("#id-password").val();
    let password_confirmation = $("#id-password-confirmation").val();
    var isChecked = $("#remember").is(":checked") ? 1 : 0;

    $postData = {
        email: gmail,
        password: password,
        isChecked: isChecked,
    };
    if (password !== password_confirmation) {
        alert("Mật khẩu không trùng nhau!");
    } else {
        $.ajax({
            url: "/postregister",
            method: "POST",
            data: $postData,
            headers: {
                "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
                Accept: "application/json",
            },
            success: function (res) {
                alert(res.data.mess);
                console.log(res);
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
