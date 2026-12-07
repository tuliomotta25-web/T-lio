# Autonomia de Coque — Google Apps Script

Versão Web App (GAS) do `Autonomia de Coque.html`. A interface, os cálculos, os
cenários e o **Card para a Diretoria** são os mesmos. Mudanças:

- **Armazenamento:** as premissas ficam nas **Propriedades do Script**,
  compartilhadas por todos que acessam o link (antes ficavam no `localStorage`
  de cada navegador). O status "Salvo às hh:mm" aparece no cabeçalho.
- **Botão "Ver card para a Diretoria":** rola até o card via JavaScript, porque
  âncoras `#card-diretoria` não funcionam dentro do iframe do Apps Script.
- **"Restaurar valores iniciais"** pede confirmação, já que afeta todos os usuários.

## Arquivos

| Arquivo           | Conteúdo                                         |
|-------------------|--------------------------------------------------|
| `Code.gs`         | Backend: `doGet`, `getData`, `setData`, `resetData` |
| `Index.html`      | Interface completa                               |
| `appsscript.json` | Manifesto (fuso de São Paulo, V8, Web App)       |

## Como publicar

1. Acesse https://script.google.com e clique em **Novo projeto**.
2. Cole o conteúdo de `Code.gs` no arquivo `Código.gs` que já vem criado.
3. Clique em **+ → HTML**, dê o nome `Index` (exatamente assim) e cole o conteúdo de `Index.html`.
4. (Opcional) Em **Configurações do projeto**, marque *Mostrar arquivo de manifesto "appsscript.json"* e cole o conteúdo de `appsscript.json`.
5. **Implantar → Nova implantação → Tipo: App da Web**
   - Executar como: **Eu**
   - Quem pode acessar: conforme a necessidade (ex.: *Qualquer pessoa da organização*)
6. Autorize e abra a URL gerada.

Para atualizar depois: **Implantar → Gerenciar implantações → Editar → Nova versão**.
Para voltar aos valores iniciais pelo editor, rode a função `resetData`.
