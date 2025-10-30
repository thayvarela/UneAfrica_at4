// scripts.js - Produção: sem console.log
(() => {
  'use strict';

  // === TEMA ===
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  const setTheme = (theme) => {
    html.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    themeToggle?.setAttribute('aria-label', `Alternar para modo ${theme === 'dark' ? 'claro' : 'escuro'}`);
  };

  const initTheme = () => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (prefersDark ? 'dark' : 'light'));
  };

  themeToggle?.addEventListener('click', () => {
    const current = html.dataset.theme || 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  // === MENU HAMBURGER ===
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !expanded);
      mobileNav.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-nav a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // === SUBMENU MOBILE ===
  document.querySelectorAll('.mobile-nav .nav-item').forEach(item => {
    const link = item.querySelector('a');
    const submenu = item.querySelector('.submenu');
    if (submenu && link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });

  // === MÁSCARAS ===
  const mask = (input, pattern) => {
    input.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      v = v.replace(pattern, '$1');
      e.target.value = v.substring(0, pattern.source.length);
    });
  };

  const cpfInput = document.getElementById('cpf');
  const telInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');

  if (cpfInput) mask(cpfInput, /(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  if (telInput) mask(telInput, /(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  if (cepInput) mask(cepInput, /(\d{5})(\d{3})/, '$1-$2');

  // === BUSCA CEP ===
  if (cepInput) {
    cepInput.addEventListener('blur', () => {
      const cep = cepInput.value.replace(/\D/g, '');
      if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
          .then(res => res.json())
          .then(data => {
            if (!data.erro) {
              document.getElementById('cidade').value = data.localidade;
              document.getElementById('estado').value = data.uf;
            }
          });
      }
    });
  }

  // === VALIDAÇÃO FORMULÁRIO ===
  const form = document.getElementById('cadastroForm');
  const feedback = document.getElementById('formFeedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const required = ['nome', 'email', 'cpf', 'telefone', 'nascimento', 'termos'];
      const allFilled = required.every(id => {
        const el = document.getElementById(id);
        return el && (el.type === 'checkbox' ? el.checked : el.value.trim());
      });

      if (!allFilled) {
        feedback.innerHTML = '<p style="color:red;">Preencha todos os campos obrigatórios e aceite os termos.</p>';
        return;
      }

      feedback.innerHTML = '<p style="color:green;">Cadastro enviado com sucesso!</p>';
      setTimeout(() => {
        form.reset();
        feedback.innerHTML = '';
      }, 3000);
    });
  }

  // === FOCUS NO MAIN ===
  const main = document.getElementById('main-content');
  if (main) main.focus();

  // === INIT ===
  document.addEventListener('DOMContentLoaded', initTheme);
})();