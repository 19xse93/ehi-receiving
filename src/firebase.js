// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDchDtXinUaSPOWW56j6HCjzDhYoKNE9J0',
  authDomain: 'project-ehi-262ec.firebaseapp.com',
  projectId: 'project-ehi-262ec',
  storageBucket: 'project-ehi-262ec.firebasestorage.app',
  messagingSenderId: '519235469732',
  appId: '1:519235469732:web:6a9fb25a6869bbe47b0131',
  measurementId: 'G-SX0Q9G2TSS',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
