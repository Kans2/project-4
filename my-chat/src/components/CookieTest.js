import React from 'react';
import Cookies from 'js-cookie';

function CookieTest() {
    const accessToken = Cookies.get('accessToken');
    const refreshToken = Cookies.get('refreshToken');
    const allCookies = document.cookie;

    return (
        <div>
            <p>Access Token: {accessToken}</p>
            <p>Refresh Token: {refreshToken}</p>
            <p>All Cookies: {allCookies}</p>
        </div>
    );
}

export default CookieTest;