import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Tempo total/máximo para um teste ser executado
  timeout: 60000,
  
  use: {
    // Tempo total/máximo para uma ação ser executada
    actionTimeout: 5000, 
    // Tempo total/máximo para uma navegação ser executada
    navigationTimeout: 10000,
    // Deixei false para o navegador abrir e você ver o robô trabalhando!
    headless: false, 
  },
  
  expect: {
    // Tempo total/máximo para um expect ser executado
    timeout: 5000, 
  }
});