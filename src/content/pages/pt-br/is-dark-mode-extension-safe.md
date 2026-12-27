---
title: Uma extensão de modo escuro é segura?
metaTitle: Uma extensão de modo escuro é segura? O que conferir · Shadeflip
description: Extensões de modo escuro precisam de acesso a todos os sites que você abre. O que esse acesso permite, o que conferir antes de instalar e o que o Shadeflip faz com ele.
breadcrumb: Uma extensão de modo escuro é segura?
updated: 2026-12-27
---

Uma extensão de modo escuro pode ler e alterar todas as páginas que você abre, porque é assim que ela muda as cores de uma página. Se ela é segura depende de quem a faz e do que mais ela faz com esse acesso. Esta página lista o que conferir e dá nossas respostas para o Shadeflip.
{.lede}

## Por que uma extensão de modo escuro precisa de acesso a todos os sites? {#why-all-websites}

Para mudar as cores de uma página, uma extensão precisa rodar nessa página. Para fazer isso em qualquer site, antes de a página aparecer, ela precisa da permissão que as lojas descrevem como ler e alterar seus dados em todos os sites.

A mesma permissão deixaria uma extensão ler o que está na página. O aviso da loja não consegue dizer quais extensões fazem isso. Você precisa conferir a extensão.

## O que conferir antes de instalar {#what-to-check}

- **Quem publica.** Extensões populares são copiadas com nomes parecidos. Confira o nome de quem publica e se a página da loja tem link para o site do próprio projeto.
- **As outras permissões.** Uma extensão de modo escuro não precisa do seu histórico, dos seus cookies, dos seus downloads nem do seu tráfego de rede.
- **O que ela diz sobre dados.** A Chrome Web Store tem uma seção de privacidade em cada página, e o Firefox Add-ons mostra as permissões e uma política de privacidade. Leia.
- **O código-fonte.** Se o código é público, qualquer pessoa pode ler o que ele faz. Uma extensão pequena leva menos tempo para ler.
- **Requisições de rede.** Uma extensão que só muda cores pode funcionar sem contatar um servidor.
- **Atualizações e donos.** Extensões às vezes são vendidas, e um novo dono pode mudar o que uma atualização faz. Um registro de mudanças e um repositório público mostram o que mudou.

## O Dark Reader é seguro? {#dark-reader}

O Dark Reader é de código aberto sob a licença MIT, é publicado pela Dark Reader Ltd e tinha cerca de 7 milhões de usuários no Chrome em dezembro de 2026. Nós fazemos outra extensão, então leia a política de privacidade dele e não confie só na nossa palavra.

O problema de sempre são as cópias. Várias páginas nas lojas usam o nome "Dark Reader" e não são da Dark Reader Ltd. Instale pelos links do site dele.

## O que o Shadeflip faz com o acesso {#shadeflip}

- Ele lê o endereço da página, suas cores e suas regras de estilo. Ele não lê o texto da página.
- Ele nunca contata um servidor. Não tem analytics, anúncios nem conta.
- Ele salva seu padrão e a lista de sites que você define, no armazenamento de extensões do navegador. Os sites que você só visita não são salvos.
- Ele pede acesso a todos os sites, armazenamento, a aba ativa, scripting e o menu do botão direito. Não pede histórico, cookies, downloads nem tráfego de rede.
- São 13 arquivos pequenos de JavaScript, CSS e HTML puros, sem bibliotecas, de código aberto sob a licença BSD de 3 cláusulas.

Cada ponto é explicado em [como funciona e por que é segura](/pt-br/how-it-works.html) e na [política de privacidade](/pt-br/privacy.html). O código está no [GitHub](https://github.com/shadeflip/shadeflip).

## Como conferir uma extensão que você já tem {#check-yourself}

**Chrome, Edge e Brave:** abra a página de extensões, clique em Detalhes na extensão e veja Permissões e Acesso ao site. O acesso ao site pode ser mudado de todos os sites para sites específicos ou para ao clicar.

**Firefox:** abra Extensões e temas, clique na extensão e abra a aba Permissões.

Se uma extensão pede mais do que o trabalho dela precisa, remova-a e escolha outra.
