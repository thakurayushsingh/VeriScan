const { parse } = require('querystring');

exports.handler = async (event) => {
    const body = JSON.parse(event.body);
    const password = body.password;
    const strength = evaluatePasswordStrength(password);
    
    return {
        statusCode: 200,
        body: JSON.stringify({ message: strength }),
    };
};

function evaluatePasswordStrength(password) {
    if (password.length < 8) {
        return "Password is too short.";
    }
    if (!/\d/.test(password)) {
        return "Password should contain at least one number.";
    }
    if (!/[A-Z]/.test(password)) {
        return "Password should contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(password)) {
        return "Password should contain at least one lowercase letter.";
    }
    return "Password is strong!";
}