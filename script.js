// Configurações Globais
const API_URL = 'http://localhost:5024/api';
const TOKEN_KEY = 'app_auth_token';
const messageBox = document.getElementById('message-box');

function mostrarMensagem(texto, type='error')
{
    if(!messageBox)return;
    messageBox.textContent = texto;
    messageBox.className = type === 'error' ? 'msg-error' : 'msg-sucess';
    messageBox.style.display = 'block';
    setTimeout(() => {messageBox.style.display = 'none';}, 4000)
}

// Login
const loginForm = document.getElementById('login-form')
if(loginForm){
    const loginEmail = document.getElementById('login-email');
    const loginSenha = document.getElementById('login-password');
    const loginBtn = document.getElementById('loginBtn')

    const loginSection = document.getElementById('login-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const fetchDataBtn = document.getElementById('fetch-data-btn');
    const apiData = document.getElementById('api-data');
    const logoutBtn = document.getElementById('logout-btn');

    function initIndex(){
        const token = localStorage.getItem(TOKEN_KEY)
        if (token) { 
            loginSection.classList.add('hidden');
            dashboardSection.classList.remove('hiden');
        } else {
            dashboardSection.classList.add('hidden');
            loginSection.classList.remove('hidden');
         }
    }

    loginForm.addEventListener('submit', async(event) =>{
        event.preventDefault();
        const email = loginEmail.value;
        const password = loginSenha.value;

        try{
            loginBtn.disabled = true;
            loginBtn.textContent = 'Aguarde...';

            const response = await fetch(`${API_URL}/Auth/login`,{
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({email, password})
            });
            const dados = await response.json();
            if(!response.ok) throw new Error(data.message || 'Credenciais inválidas'); // '!' negação
            if(dados.token){
                localStorage.setItem(TOKEN_KEY,dados.token);
                initIndex();

                /* sessionStorage.setItem('userEmailll', email);*/
            }

        } catch (error){
            mostrarMensagem(error, 'error')
        } finally {
            loginBtn.disabled = false;
            loginBtn.textContent = 'Entrar'
        }

    });
    function logout(){
        localStorage.removeItem(TOKEN_KEY);
        initIndex();
        apiDataBox.style.display = 'none';
}

logoutBtn.addEventListener('click', logout);
initIndex();
}

const registroForm = document.getElementById('register');
    if(registroForm){
        // Chama a página do html
        if(localStorage.getItem(TOKEN_KEY)){
            window.location.href = 'index.html'
        }

        const nomeRegistro = document.getElementById('nome');
        const emailRegistro = document.getElementById('email');
        const passwordRegistro = document.getElementById('password');
        const confirmpasswordRegistro = document.getElementById('confirmpassword');
        const roleRegistro = document.getElementById('role')
        const submitRegistro = document.getElementById('submitbtn');
        const formRegistro = document.getElementById('registerform')

        formRegistro.addEventListener('submit', async (event) => {
           event.preventDefault();
           const nome = nomeRegistro.value;
           const email = emailRegistro.value;
           const password = passwordRegistro.value;
           const confirmpassword = confirmpasswordRegistro.value;
           const role = roleRegistro.value;

           if(password !== confirmpassword){
            return mostrarMensagem('As senhas não coincidem.','error');
           }
           try {
            submitRegistro.disabled = true;
            submitRegistro.textContent = 'Aguarde...';
           const response = await fetch (`${API_URL}/register`,{
            method: 'POST',
            headers: {'Content-Type' : 'aplication/json'},
            body: JSON.stringify({nome, email, password, role})
           });
           const dados = await response.json();

           if(!response.ok) throw new Error(dados.message || 'Erro ao criar conta.');
           alert('Conta criada com sucesso! Faça seu login.')
           window.location.href = 'index.html';

           }catch (error) {
           mostrarMensagem(error, 'error');
           } finally {
            submitRegistro.disabled = false;
            submitRegistro.textContent= ' Registrar';
           }

        })
    }