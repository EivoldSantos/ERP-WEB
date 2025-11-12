import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../Layout';
import { User, Phone, CheckCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';

// Lista de códigos de país para o dropdown (sem duplicatas)
const countryCodes = [
  { code: '+55', country: 'Brasil', flag: '🇧🇷' },
  { code: '+1', country: 'Estados Unidos/Canadá', flag: '🇺🇸' },
  { code: '+54', country: 'Argentina', flag: '🇦🇷' },
  { code: '+56', country: 'Chile', flag: '🇨🇱' },
  { code: '+52', country: 'México', flag: '🇲🇽' },
  { code: '+351', country: 'Portugal', flag: '🇵🇹' },
  { code: '+34', country: 'Espanha', flag: '🇪🇸' },
  { code: '+33', country: 'França', flag: '🇫🇷' },
  { code: '+49', country: 'Alemanha', flag: '🇩🇪' },
  { code: '+44', country: 'Reino Unido', flag: '🇬🇧' },
  { code: '+39', country: 'Itália', flag: '🇮🇹' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+81', country: 'Japão', flag: '🇯🇵' },
  { code: '+91', country: 'Índia', flag: '🇮🇳' },
  { code: '+61', country: 'Austrália', flag: '🇦🇺' },
  { code: '+7', country: 'Rússia', flag: '🇷🇺' },
  { code: '+82', country: 'Coreia do Sul', flag: '🇰🇷' },
  { code: '+31', country: 'Holanda', flag: '🇳🇱' },
  { code: '+46', country: 'Suécia', flag: '🇸🇪' },
  { code: '+47', country: 'Noruega', flag: '🇳🇴' },
  { code: '+45', country: 'Dinamarca', flag: '🇩🇰' },
  { code: '+41', country: 'Suíça', flag: '🇨🇭' },
  { code: '+43', country: 'Áustria', flag: '🇦🇹' },
  { code: '+32', country: 'Bélgica', flag: '🇧🇪' },
  { code: '+353', country: 'Irlanda', flag: '🇮🇪' },
  { code: '+358', country: 'Finlândia', flag: '🇫🇮' },
  { code: '+48', country: 'Polônia', flag: '🇵🇱' },
  { code: '+420', country: 'República Tcheca', flag: '🇨🇿' },
  { code: '+36', country: 'Hungria', flag: '🇭🇺' },
  { code: '+40', country: 'Romênia', flag: '🇷🇴' },
  { code: '+359', country: 'Bulgária', flag: '🇧🇬' },
  { code: '+385', country: 'Croácia', flag: '🇭🇷' },
  { code: '+386', country: 'Eslovênia', flag: '🇸🇮' },
  { code: '+421', country: 'Eslováquia', flag: '🇸🇰' },
  { code: '+370', country: 'Lituânia', flag: '🇱🇹' },
  { code: '+371', country: 'Letônia', flag: '🇱🇻' },
  { code: '+372', country: 'Estônia', flag: '🇪🇪' },
  { code: '+30', country: 'Grécia', flag: '🇬🇷' },
  { code: '+357', country: 'Chipre', flag: '🇨🇾' },
  { code: '+356', country: 'Malta', flag: '🇲🇹' },
  { code: '+352', country: 'Luxemburgo', flag: '🇱🇺' },
  { code: '+377', country: 'Mônaco', flag: '🇲🇨' },
  { code: '+378', country: 'San Marino', flag: '🇸🇲' },
  { code: '+376', country: 'Andorra', flag: '🇦🇩' },
  { code: '+423', country: 'Liechtenstein', flag: '🇱🇮' },
  { code: '+90', country: 'Turquia', flag: '🇹🇷' },
  { code: '+380', country: 'Ucrânia', flag: '🇺🇦' },
  { code: '+375', country: 'Bielorrússia', flag: '🇧🇾' },
  { code: '+373', country: 'Moldávia', flag: '🇲🇩' },
  { code: '+374', country: 'Armênia', flag: '🇦🇲' },
  { code: '+381', country: 'Sérvia', flag: '🇷🇸' },
  { code: '+382', country: 'Montenegro', flag: '🇲🇪' },
  { code: '+383', country: 'Kosovo', flag: '🇽🇰' },
  { code: '+387', country: 'Bósnia e Herzegovina', flag: '🇧🇦' },
  { code: '+389', country: 'Macedônia do Norte', flag: '🇲🇰' },
  { code: '+500', country: 'Ilhas Malvinas', flag: '🇫🇰' },
  { code: '+501', country: 'Belize', flag: '🇧🇿' },
  { code: '+502', country: 'Guatemala', flag: '🇬🇹' },
  { code: '+503', country: 'El Salvador', flag: '🇸🇻' },
  { code: '+504', country: 'Honduras', flag: '🇭🇳' },
  { code: '+505', country: 'Nicarágua', flag: '🇳🇮' },
  { code: '+506', country: 'Costa Rica', flag: '🇨🇷' },
  { code: '+507', country: 'Panamá', flag: '🇵🇦' },
  { code: '+508', country: 'São Pedro e Miquelão', flag: '🇵🇲' },
  { code: '+509', country: 'Haiti', flag: '🇭🇹' },
  { code: '+590', country: 'Guadalupe', flag: '🇬🇵' },
  { code: '+591', country: 'Bolívia', flag: '🇧🇴' },
  { code: '+592', country: 'Guiana', flag: '🇬🇾' },
  { code: '+593', country: 'Equador', flag: '🇪🇨' },
  { code: '+594', country: 'Guiana Francesa', flag: '🇬🇫' },
  { code: '+595', country: 'Paraguai', flag: '🇵🇾' },
  { code: '+596', country: 'Martinica', flag: '🇲🇶' },
  { code: '+597', country: 'Suriname', flag: '🇸🇷' },
  { code: '+598', country: 'Uruguai', flag: '🇺🇾' },
  { code: '+599', country: 'Antilhas Holandesas', flag: '🇧🇶' },
  { code: '+670', country: 'Timor-Leste', flag: '🇹🇱' },
  { code: '+672', country: 'Ilha Norfolk', flag: '🇳🇫' },
  { code: '+673', country: 'Brunei', flag: '🇧🇳' },
  { code: '+674', country: 'Nauru', flag: '🇳🇷' },
  { code: '+675', country: 'Papua Nova Guiné', flag: '🇵🇬' },
  { code: '+676', country: 'Tonga', flag: '🇹🇴' },
  { code: '+677', country: 'Ilhas Salomão', flag: '🇸🇧' },
  { code: '+678', country: 'Vanuatu', flag: '🇻🇺' },
  { code: '+679', country: 'Fiji', flag: '🇫🇯' },
  { code: '+680', country: 'Palau', flag: '🇵🇼' },
  { code: '+681', country: 'Wallis e Futuna', flag: '🇼🇫' },
  { code: '+682', country: 'Ilhas Cook', flag: '🇨🇰' },
  { code: '+683', country: 'Niue', flag: '🇳🇺' },
  { code: '+684', country: 'Samoa Americana', flag: '🇦🇸' },
  { code: '+685', country: 'Samoa', flag: '🇼🇸' },
  { code: '+686', country: 'Kiribati', flag: '🇰🇮' },
  { code: '+687', country: 'Nova Caledônia', flag: '🇳🇨' },
  { code: '+688', country: 'Tuvalu', flag: '🇹🇻' },
  { code: '+689', country: 'Polinésia Francesa', flag: '🇵🇫' },
  { code: '+690', country: 'Tokelau', flag: '🇹🇰' },
  { code: '+691', country: 'Micronésia', flag: '🇫🇲' },
  { code: '+692', country: 'Ilhas Marshall', flag: '🇲🇭' },
  { code: '+850', country: 'Coreia do Norte', flag: '🇰🇵' },
  { code: '+852', country: 'Hong Kong', flag: '🇭🇰' },
  { code: '+853', country: 'Macau', flag: '🇲🇴' },
  { code: '+855', country: 'Camboja', flag: '🇰🇭' },
  { code: '+856', country: 'Laos', flag: '🇱🇦' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+886', country: 'Taiwan', flag: '🇹🇼' },
  { code: '+960', country: 'Maldivas', flag: '🇲🇻' },
  { code: '+961', country: 'Líbano', flag: '🇱🇧' },
  { code: '+962', country: 'Jordânia', flag: '🇯🇴' },
  { code: '+963', country: 'Síria', flag: '🇸🇾' },
  { code: '+964', country: 'Iraque', flag: '🇮🇶' },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼' },
  { code: '+966', country: 'Arábia Saudita', flag: '🇸🇦' },
  { code: '+967', country: 'Iêmen', flag: '🇾🇪' },
  { code: '+968', country: 'Omã', flag: '🇴🇲' },
  { code: '+970', country: 'Palestina', flag: '🇵🇸' },
  { code: '+971', country: 'Emirados Árabes Unidos', flag: '🇦🇪' },
  { code: '+972', country: 'Israel', flag: '🇮🇱' },
  { code: '+973', country: 'Bahrein', flag: '🇧🇭' },
  { code: '+974', country: 'Catar', flag: '🇶🇦' },
  { code: '+975', country: 'Butão', flag: '🇧🇹' },
  { code: '+976', country: 'Mongólia', flag: '🇲🇳' },
  { code: '+977', country: 'Nepal', flag: '🇳🇵' },
  { code: '+992', country: 'Tajiquistão', flag: '🇹🇯' },
  { code: '+993', country: 'Turcomenistão', flag: '🇹🇲' },
  { code: '+994', country: 'Azerbaijão', flag: '🇦🇿' },
  { code: '+995', country: 'Geórgia', flag: '🇬🇪' },
  { code: '+996', country: 'Quirguistão', flag: '🇰🇬' },
  { code: '+998', country: 'Uzbequistão', flag: '🇺🇿' },
  { code: '+20', country: 'Egito', flag: '🇪🇬' },
  { code: '+218', country: 'Líbia', flag: '🇱🇾' },
  { code: '+216', country: 'Tunísia', flag: '🇹🇳' },
  { code: '+213', country: 'Argélia', flag: '🇩🇿' },
  { code: '+212', country: 'Marrocos', flag: '🇲🇦' },
  { code: '+222', country: 'Mauritânia', flag: '🇲🇷' },
  { code: '+223', country: 'Mali', flag: '🇲🇱' },
  { code: '+224', country: 'Guiné', flag: '🇬🇳' },
  { code: '+225', country: 'Costa do Marfim', flag: '🇨🇮' },
  { code: '+226', country: 'Burkina Faso', flag: '🇧🇫' },
  { code: '+227', country: 'Níger', flag: '🇳🇪' },
  { code: '+228', country: 'Togo', flag: '🇹🇬' },
  { code: '+229', country: 'Benin', flag: '🇧🇯' },
  { code: '+230', country: 'Maurício', flag: '🇲🇺' },
  { code: '+231', country: 'Libéria', flag: '🇱🇷' },
  { code: '+232', country: 'Serra Leoa', flag: '🇸🇱' },
  { code: '+233', country: 'Gana', flag: '🇬🇭' },
  { code: '+234', country: 'Nigéria', flag: '🇳🇬' },
  { code: '+235', country: 'Chade', flag: '🇹🇩' },
  { code: '+236', country: 'República Centro-Africana', flag: '🇨🇫' },
  { code: '+237', country: 'Camarões', flag: '🇨🇲' },
  { code: '+238', country: 'Cabo Verde', flag: '🇨🇻' },
  { code: '+239', country: 'São Tomé e Príncipe', flag: '🇸🇹' },
  { code: '+240', country: 'Guiné Equatorial', flag: '🇬🇶' },
  { code: '+241', country: 'Gabão', flag: '🇬🇦' },
  { code: '+242', country: 'República do Congo', flag: '🇨🇬' },
  { code: '+243', country: 'República Democrática do Congo', flag: '🇨🇩' },
  { code: '+244', country: 'Angola', flag: '🇦🇴' },
  { code: '+245', country: 'Guiné-Bissau', flag: '🇬🇼' },
  { code: '+246', country: 'Território Britânico do Oceano Índico', flag: '🇮🇴' },
  { code: '+248', country: 'Seicheles', flag: '🇸🇨' },
  { code: '+249', country: 'Sudão', flag: '🇸🇩' },
  { code: '+250', country: 'Ruanda', flag: '🇷🇼' },
  { code: '+251', country: 'Etiópia', flag: '🇪🇹' },
  { code: '+252', country: 'Somália', flag: '🇸🇴' },
  { code: '+253', country: 'Djibuti', flag: '🇩🇯' },
  { code: '+254', country: 'Quênia', flag: '🇰🇪' },
  { code: '+255', country: 'Tanzânia', flag: '🇹🇿' },
  { code: '+256', country: 'Uganda', flag: '🇺🇬' },
  { code: '+257', country: 'Burundi', flag: '🇧🇮' },
  { code: '+258', country: 'Moçambique', flag: '🇲🇿' },
  { code: '+260', country: 'Zâmbia', flag: '🇿🇲' },
  { code: '+261', country: 'Madagascar', flag: '🇲🇬' },
  { code: '+262', country: 'Reunião', flag: '🇷🇪' },
  { code: '+263', country: 'Zimbábue', flag: '🇿🇼' },
  { code: '+264', country: 'Namíbia', flag: '🇳🇦' },
  { code: '+265', country: 'Malawi', flag: '🇲🇼' },
  { code: '+266', country: 'Lesoto', flag: '🇱🇸' },
  { code: '+267', country: 'Botsuana', flag: '🇧🇼' },
  { code: '+268', country: 'Suazilândia', flag: '🇸🇿' },
  { code: '+269', country: 'Comores', flag: '🇰🇲' },
  { code: '+290', country: 'Santa Helena', flag: '🇸🇭' },
  { code: '+291', country: 'Eritreia', flag: '🇪🇷' },
  { code: '+297', country: 'Aruba', flag: '🇦🇼' },
  { code: '+298', country: 'Ilhas Faroé', flag: '🇫🇴' },
  { code: '+299', country: 'Groenlândia', flag: '🇬🇱' },
  { code: '+350', country: 'Gibraltar', flag: '🇬🇮' },
  { code: '+354', country: 'Islândia', flag: '🇮🇸' },
  { code: '+355', country: 'Albânia', flag: '🇦🇱' }
];

// Função para formatação de telefone baseada no código do país selecionado
const formatPhoneNumber = (value, countryCode) => {
  // Remove todos os caracteres não numéricos
  const numbers = value.replace(/\D/g, '');
  
  // Se não há números, retorna vazio
  if (!numbers) return '';
  
  // Formatação baseada no código do país
  switch (countryCode) {
    case '+55': // Brasil - DDD + 8 ou 9 dígitos
      if (numbers.length >= 2) {
        const ddd = numbers.substring(0, 2);
        const number = numbers.substring(2);
        
        if (number.length === 0) {
          return ddd;
        } else if (number.length <= 4) {
          return `${ddd} ${number}`;
        } else if (number.length <= 8) {
          return `${ddd} ${number.substring(0, 4)}-${number.substring(4)}`;
        } else if (number.length === 9) {
          return `${ddd} ${number.substring(0, 5)}-${number.substring(5)}`;
        } else {
          return `${ddd} ${number.substring(0, 5)}-${number.substring(5, 9)}`;
        }
      }
      return numbers;
      
    case '+1': // EUA/Canadá - 10 dígitos
      if (numbers.length >= 3) {
        const areaCode = numbers.substring(0, 3);
        const number = numbers.substring(3);
        
        if (number.length === 0) {
          return `(${areaCode}`;
        } else if (number.length <= 3) {
          return `(${areaCode}) ${number}`;
        } else {
          return `(${areaCode}) ${number.substring(0, 3)}-${number.substring(3)}`;
        }
      } else if (numbers.length > 0) {
        return `(${numbers}`;
      }
      return numbers;
      
    case '+54': // Argentina - 10-11 dígitos
      if (numbers.length >= 2) {
        const areaCode = numbers.substring(0, 2);
        const number = numbers.substring(2);
        
        if (number.length === 0) {
          return areaCode;
        } else if (number.length <= 4) {
          return `${areaCode} ${number}`;
        } else {
          return `${areaCode} ${number.substring(0, 4)}-${number.substring(4)}`;
        }
      }
      return numbers;
      
    case '+56': // Chile - 8-9 dígitos
      if (numbers.length >= 2) {
        const areaCode = numbers.substring(0, 2);
        const number = numbers.substring(2);
        
        if (number.length === 0) {
          return areaCode;
        } else if (number.length <= 3) {
          return `${areaCode} ${number}`;
        } else {
          return `${areaCode} ${number.substring(0, 3)}-${number.substring(3)}`;
        }
      }
      return numbers;
      
    case '+52': // México - 10 dígitos
      if (numbers.length >= 3) {
        const areaCode = numbers.substring(0, 3);
        const number = numbers.substring(3);
        
        if (number.length === 0) {
          return areaCode;
        } else if (number.length <= 3) {
          return `${areaCode} ${number}`;
        } else {
          return `${areaCode} ${number.substring(0, 3)}-${number.substring(3)}`;
        }
      }
      return numbers;
      
    case '+351': // Portugal - 9 dígitos
      if (numbers.length >= 3) {
        const number = numbers.substring(3);
        if (number.length <= 3) {
          return number;
        } else if (number.length <= 6) {
          return `${number.substring(0, 3)} ${number.substring(3)}`;
        } else {
          return `${number.substring(0, 3)} ${number.substring(3, 6)} ${number.substring(6)}`;
        }
      }
      return numbers;
      
    case '+34': // Espanha - 9 dígitos
      if (numbers.length >= 2) {
        const number = numbers.substring(2);
        if (number.length <= 3) {
          return number;
        } else if (number.length <= 6) {
          return `${number.substring(0, 3)} ${number.substring(3)}`;
        } else {
          return `${number.substring(0, 3)} ${number.substring(3, 6)} ${number.substring(6)}`;
        }
      }
      return numbers;
      
    default:
      // Formato genérico para outros países
      if (numbers.length <= 3) {
        return numbers;
      } else if (numbers.length <= 6) {
        return `${numbers.substring(0, 3)} ${numbers.substring(3)}`;
      } else {
        return `${numbers.substring(0, 3)} ${numbers.substring(3, 6)} ${numbers.substring(6)}`;
      }
  }
};

// Função para validar formato de telefone
const validatePhoneNumber = (phoneNumber, countryCode) => {
  const numbers = phoneNumber.replace(/\D/g, '');
  
  // Validações básicas
  if (numbers.length < 7) return false;
  if (numbers.length > 15) return false;
  
  // Validação específica por país
  switch (countryCode) {
    case '+55': // Brasil - DDD (2) + número (8 ou 9)
      return numbers.length === 10 || numbers.length === 11;
    case '+1': // EUA/Canadá - 10 dígitos
      return numbers.length === 10;
    case '+54': // Argentina - 10-11 dígitos
      return numbers.length === 10 || numbers.length === 11;
    case '+56': // Chile - 8-9 dígitos
      return numbers.length === 8 || numbers.length === 9;
    case '+52': // México - 10 dígitos
      return numbers.length === 10;
    case '+351': // Portugal - 9 dígitos
      return numbers.length === 9;
    case '+34': // Espanha - 9 dígitos
      return numbers.length === 9;
    case '+33': // França - 9 dígitos
      return numbers.length === 9;
    case '+49': // Alemanha - 10-11 dígitos
      return numbers.length === 10 || numbers.length === 11;
    case '+44': // Reino Unido - 10-11 dígitos
      return numbers.length === 10 || numbers.length === 11;
    case '+39': // Itália - 10 dígitos
      return numbers.length === 10;
    case '+86': // China - 11 dígitos
      return numbers.length === 11;
    case '+81': // Japão - 10-11 dígitos
      return numbers.length === 10 || numbers.length === 11;
    case '+91': // Índia - 10 dígitos
      return numbers.length === 10;
    case '+61': // Austrália - 9 dígitos
      return numbers.length === 9;
    default:
      return numbers.length >= 7 && numbers.length <= 15;
  }
};

const API_BASE_URL = 'http://26.232.171.144:8000';

const CadastroCliente = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    countryCode: '+55', // Padrão Brasil
    numeroTelefone: '',
    situacao: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'numeroTelefone') {
      // Se o campo está vazio, limpa completamente
      if (!value.trim()) {
        setFormData(prev => ({
          ...prev,
          [name]: ''
        }));
        return;
      }
      
      // Aplica formatação automática para o campo de telefone baseada no código do país
      const formattedValue = formatPhoneNumber(value, formData.countryCode);
      setFormData(prev => ({
        ...prev,
        [name]: formattedValue
      }));
    } else if (name === 'countryCode') {
      // Quando muda o código do país, reformata o número existente
      setFormData(prev => ({
        ...prev,
        [name]: value,
        numeroTelefone: prev.numeroTelefone ? formatPhoneNumber(prev.numeroTelefone, value) : ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const verificarClienteExistente = async (nomeCliente) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/listclientes`);
      const clientesExistentes = response.data;
      
      if (Array.isArray(clientesExistentes)) {
        return clientesExistentes.some(cliente =>
          cliente.nome && cliente.nome.toLowerCase() === nomeCliente.toLowerCase()
        );
      }
      return false;
    } catch (error) {
      console.error('Erro ao verificar cliente existente:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { nome, countryCode, numeroTelefone, situacao } = formData;
    
    if (!nome.trim() || !numeroTelefone.trim() || !situacao) {
      toast.error('Preencha todos os campos!');
      return;
    }

    // Valida o formato do telefone
    if (!validatePhoneNumber(numeroTelefone, countryCode)) {
      toast.error('Formato de telefone inválido!');
      return;
    }

    setLoading(true);

    try {
      // Verificar se cliente já existe
      const clienteJaExiste = await verificarClienteExistente(nome.trim());
      if (clienteJaExiste) {
        toast.error('Um cliente com este nome já está cadastrado.');
        return;
      }

      const clienteData = {
        nome: nome.trim(),
        numeroTelefone: `${countryCode} ${numeroTelefone.trim()}`,
        situacao: situacao
      };

      await axios.post(`${API_BASE_URL}/createcliente`, clienteData);
      
      toast.success('Cliente cadastrado com sucesso!');
      setFormData({ nome: '', countryCode: '+55', numeroTelefone: '', situacao: '' });
      
      // Redirecionar após 2 segundos
      setTimeout(() => {
        navigate('/cadastro');
      }, 2000);

    } catch (error) {
      console.error('Erro ao cadastrar cliente:', error);
      toast.error('Erro ao cadastrar cliente. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Cadastro de Cliente">
      <div className="max-w-2xl mx-auto">
        <Card className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-center mb-6 sm:mb-8">
            <div className="p-2 sm:p-3 bg-primary-100 rounded-xl mr-3 sm:mr-4 flex-shrink-0">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-primary-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-heading-lg sm:text-heading-xl text-neutral-900 font-heading">Cadastro de Cliente</h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-1">Preencha os dados do novo cliente</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nome Completo"
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Nome completo do cliente"
              disabled={loading}
              required
            />

            <div>
              <label className="form-label">Telefone</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="w-full sm:w-40">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="form-input text-sm"
                    disabled={loading}
                    required
                  >
                    {countryCodes.map((country) => (
                      <option key={`${country.code}-${country.country}`} value={country.code}>
                        {country.flag} {country.code}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <input
                    type="tel"
                    name="numeroTelefone"
                    value={formData.numeroTelefone}
                    onChange={handleChange}
                    placeholder="Digite apenas os números"
                    maxLength={20}
                    disabled={loading}
                    required
                    className="form-input"
                  />
                </div>
              </div>
              <div className="text-xs text-neutral-500 mt-1">
                Exemplo: {formData.countryCode === '+55' ? '11 99999-9999' : 
                         formData.countryCode === '+1' ? '(555) 123-4567' :
                         formData.countryCode === '+54' ? '11 1234-5678' :
                         formData.countryCode === '+56' ? '2 123-4567' :
                         'Digite o número completo'}
              </div>
            </div>

            <div>
              <label className="form-label">Situação do Cliente</label>
              <select
                name="situacao"
                value={formData.situacao}
                onChange={handleChange}
                className="form-input"
                disabled={loading}
                required
              >
                <option value="">Selecione a situação</option>
                <option value="Sim">Ativo</option>
                <option value="Não">Inativo</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 pt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/cadastro')}
                disabled={loading}
                className="flex items-center justify-center w-full sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="flex items-center justify-center w-full sm:w-auto"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Salvar Cliente
              </Button>
            </div>
          </form>

          {/* Dicas */}
          <div className="mt-6 sm:mt-8 bg-primary-50 rounded-lg p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-primary-900 mb-2">Dicas:</h3>
            <ul className="text-xs sm:text-sm text-primary-800 space-y-1">
              <li>• Use o nome completo do cliente para facilitar a identificação</li>
              <li>• Selecione o código do país no dropdown e digite apenas os números</li>
              <li>• O sistema formata automaticamente conforme o país selecionado</li>
              <li>• Clientes ativos podem fazer compras no sistema</li>
              <li>• Clientes inativos não aparecerão nas listas de venda</li>
            </ul>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default CadastroCliente;
