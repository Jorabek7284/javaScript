let ota = document.createElement('div')
ota.style.width = '450px'
ota.style.height = '500px'
ota.style.border = '1px solid black'
ota.style.margin = 'auto'
ota.style.boxShadow = '2px 2px 2px 2px'
ota.style.marginTop = '50px'
document.body.append(ota)

let qlik = document.createElement('h1')
qlik.innerHTML = 'Qlik'
qlik.style.fontSize = '45px'
qlik.style.fontWeight = '900'
qlik.style.textAlign = 'center'
ota.append(qlik)

let ldap = document.createElement('p')
ldap.innerHTML = 'Qlik Sense sample LDAP login page'
ldap.style.textAlign = 'center'
ota.append(ldap)

let username = document.createElement('input')
username.setAttribute('placeHolder', 'Username')
username.style.width = '300px'
username.style.height = '40px'
username.style.marginLeft = '75px'
username.style.marginTop = '10px'
ota.append(username)

let password = document.createElement('input')
password.setAttribute('placeHolder', 'Password')
password.style.width = '300px'
password.style.height = '40px'
password.style.marginLeft = '75px'
password.style.marginTop = '20px'
ota.append(password)

let button = document.createElement('button')
button.innerHTML = '<b>LOGIN</b>'
button.style.width = '310px'
button.style.height = '50px'
button.style.textAlign = 'center'
button.style.backgroundColor = 'rgb(4, 215, 4)'
button.style.color = 'white'
button.style.border = '0'
button.style.marginLeft = '75px'
button.style.marginTop = '20px'
ota.append(button)

let need = document.createElement('p')
need.innerHTML = 'Need setup help? QlikLogin - Github'
need.style.color = 'grey'
need.style.textAlign = 'center'
ota.append(need)

let welcome = document.createElement('p')
welcome.innerHTML = 'Welcome - Please log in above'
welcome.style.textAlign = 'center'
ota.append(welcome)