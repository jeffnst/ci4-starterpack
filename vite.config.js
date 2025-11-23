// vite.config.js
import { defineConfig } from 'vite';
import liveReload from 'vite-plugin-live-reload';

export default defineConfig({
    plugins: [
        // Pantau perubahan file di folder App CodeIgniter
        liveReload('../app/**'),
    ],

    // Tentukan root untuk file source frontend Anda
    root: 'frontend',
    build: {
        // Tentukan direktori output build, relatif terhadap 'root'
        outDir: '../public/build',
        emptyOutDir: true,
        // Hasilkan manifest file untuk integrasi dengan backend
        manifest: true,
        rollupOptions: {
            // Tentukan entry point (file utama) untuk aset Anda
            input: {
               // userAccount: 'frontend/js/userAccount.js',
               // app: 'frontend/js/app.js',
               // appDashboard: 'frontend/js/appDashboard.js',
               
               // login: 'frontend/js/login.js', 
               // loginAdmin: 'frontend/js/loginAdmin.js',
               // loginMember: 'frontend/js/loginMember.js',
               // masterData: 'frontend/js/masterData.js',

               

                //form

               // formBiodata1: 'frontend/js/forms/formBiodata1.js',
                

               

            },
        },
    },
    server: {
        // Konfigurasi server development Vite
        strictPort: true,
        port: 5174, // Port standar Vite
    }
});