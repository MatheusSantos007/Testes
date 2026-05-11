//Data-Driven Testing
import { test } from '@playwright/test';
import { ProductListPage } from '../pages/ProductListPage';
import { DiscountFormPage } from '../pages/DiscountFormPage';
import { DiscountResultPage } from '../pages/DiscountResultPage';


const osOutros11Casos = [
  // Fluxos de Exceção (Quantidade <= 0)
  { ct: 'CT01', cliente: 'A', qtde: 0, fator: null, tipo: 'excecao' },
  { ct: 'CT02', cliente: 'B', qtde: 0, fator: null, tipo: 'excecao' },
  { ct: 'CT03', cliente: 'C', qtde: 0, fator: null, tipo: 'excecao' },
  
  // Fluxos de Sucesso
  { ct: 'CT05', cliente: 'B', qtde: 99, fator: '0,85', tipo: 'sucesso' },
  { ct: 'CT06', cliente: 'C', qtde: 99, fator: '0,80', tipo: 'sucesso' },
  { ct: 'CT07', cliente: 'A', qtde: 500, fator: '0,95', tipo: 'sucesso' },
  { ct: 'CT08', cliente: 'B', qtde: 500, fator: '0,90', tipo: 'sucesso' },
  { ct: 'CT09', cliente: 'C', qtde: 500, fator: '0,85', tipo: 'sucesso' },
  { ct: 'CT10', cliente: 'A', qtde: 1000, fator: '1,00', tipo: 'sucesso' },
  { ct: 'CT11', cliente: 'B', qtde: 1000, fator: '0,95', tipo: 'sucesso' },
  { ct: 'CT12', cliente: 'C', qtde: 1000, fator: '0,90', tipo: 'sucesso' },
] as const;

test.describe('UC001 - Calcular Desconto de Produto (Os 11 Cenários)', () => {

  // O Playwright vai ler a lista acima e gerar 11 testes separados automaticamente
  for (const cenario of osOutros11Casos) {
    
    test(`${cenario.ct}: Cliente ${cenario.cliente}, Quantidade ${cenario.qtde}`, async ({ page }) => {
      const productListPage = new ProductListPage(page);
      const discountFormPage = new DiscountFormPage(page);
      const discountResultPage = new DiscountResultPage(page);

      // AAA: Arrange (Preparar)
      await productListPage.goto();
      await productListPage.selecionarPrimeiroProdutoParaCalculo();

      // AAA: Act (Agir)
      await discountFormPage.preencherFormulario(cenario.cliente, cenario.qtde);
      await discountFormPage.calcularDesconto();

      // AAA: Assert (Verificar)
      if (cenario.tipo === 'sucesso') {
        await discountResultPage.validarTipoDeCliente(cenario.cliente);
        await discountResultPage.validarQuantidade(cenario.qtde);
        await discountResultPage.validarFatorDeDesconto(cenario.fator!);
        await discountResultPage.validarMensagemDeSucesso();
      } else {
        // Para os casos de exceção (CT01, CT02, CT03)
        await discountResultPage.validarMensagemDeErro(/A quantidade informada deve ser maior ou igual a 01/i);
      }
    });
  }
});