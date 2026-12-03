# CI Hub — Central colaborativa de estudantes

Portal não oficial do CI INOVADOR. Informações organizadas por alunos, sujeitas a erros, omissões e alterações. Confirme sempre nos canais oficiais.

## Publicar
1. Crie um repositório público `ci-inovador-hub` no GitHub.
2. Envie os arquivos deste pacote para a raiz do repositório (não inclua `links-internos.js`).
3. Em Settings > Pages, escolha Deploy from a branch, `main` e `/ (root)`.
4. Após a implantação, o endereço esperado é `https://franziskafurtado.github.io/ci-inovador-hub/`.

## Desenvolvimento
Abra `index.html` diretamente no navegador ou rode `python3 -m http.server 8000` na pasta. O site não precisa de dependências ou backend. `data.js` contém os dados públicos e os eventos extraídos da agenda (sem e-mails, UIDs ou descrições). `app.js` contém a navegação, filtros e o calendário em quadro semanal (segunda a domingo), com navegação entre semanas, pesquisa e indicação de feriados/recessos. `style.css` contém os estilos. Datas são interpretadas em horário de Brasília; datas finais de eventos de dia inteiro são exclusivas conforme ICS.

## Links internos
O arquivo opcional `links-internos.js`, fornecido separadamente, pode ser copiado para a pasta apenas para uso local. Ele contém links de aulas, grupos e materiais compartilhados. **Não faça upload desse arquivo ou da agenda original ao repositório público.** O `.gitignore` impede inclusão acidental via Git, mas não protege contra upload manual. A ausência do arquivo é esperada no site público. Para incluir links restritos em portal on-line, use autenticação ou hospedagem com acesso controlado e obtenha autorização.

## Colaboração
Sugira correções por Issues ou pull requests; informe a fonte, data e o que precisa mudar. Não envie dados pessoais, planilhas de frequência, links privados ou informações confidenciais. As divergências entre agenda e plano de Gestão não foram resolvidas automaticamente. O Moodle de Digitais e DELCPG032 ainda não têm links catalogados. Materiais e anúncios foram fornecidos por alunos e não foram verificados externamente.
