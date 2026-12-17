FINPAY SMS DESK - NETLIFY DEPLOYMENT

Included:
- index.html: responsive SMS dashboard
- netlify/functions/send-sms.js: server-side proxy to FinPay SMS API
- netlify.toml: Netlify build configuration

DEPLOY (recommended: GitHub + Netlify)
1. Extract this ZIP.
2. Create a GitHub repository and upload all files/folders inside this project.
3. In Netlify, choose Add new site > Import an existing project.
4. Connect the GitHub repository.
5. Build command: leave blank. Publish directory: .
6. Deploy. Netlify reads netlify.toml and deploys the function.
7. Open the generated Netlify URL.
8. Enter your own FinPay API key in the API Key field, then send a test SMS to a number you control.

IMPORTANT
- The API key is held in sessionStorage for the current browser tab session; it is sent to your own Netlify function only when sending. It is not written to SMS history.
- The function calls the endpoint shown in the user's FinPay documentation screenshot:
  https://api.finpayultra.com/api/nondltsms
  Parameters: api_key, orderid (optional), MobileNo, Message.
- Provider status parsing uses status=SUCCESS or status_code=200. Check the displayed raw provider response if FinPay returns a different format.
- The screenshot shows the NON DLT SMS API. Confirm your account is authorized for this endpoint and comply with applicable TRAI/DLT rules and recipient consent requirements.
- Balance display is not implemented because no balance endpoint was shown in the supplied documentation.
- Do not publish this as an official FinPay product; it is an independent utility interface.
