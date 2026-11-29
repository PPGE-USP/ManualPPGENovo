# Manual de orientação a estudantes do Programa de Pós-Graduação em Ecologia da USP

O manual é escrito em **Markdown** e gerado em três formatos:

| Saída | Arquivo | Para quê |
|---|---|---|
| Página web | `docs/novo/index.html` | leitura online (GitHub Pages) |
| PDF apostila | `docs/novo/manual.pdf` | leitura e download |
| PDF livreto | `docs/novo/manual_livreto.pdf` | imprimir frente e verso, dobrar e grampear |

## Estrutura

### Arquivos com o conteúdo do manual

* `markdown/conteudo.md`: texto do manual.
* `markdown/expediente.yaml`: capa, ficha técnica (direção, CCP,
  secretaria) e contato, para a contracapa.

Para atualizar o conteúdo, basta editar esses dois arquivos; não é
preciso mexer nos templates.

### Arquivos de configuração e layout

```
logotipo_IB.jpg          logotipo da capa do PDF
markdown/
├── Makefile             receitas de geração
├── filtros/pagina.lua   referências "pág. N" no PDF
└── templates/
    ├── manual.tex       layout do PDF apostila
    ├── livreto.tex      montagem do livreto (pdfpages)
    ├── manual.html      estrutura da página web
    ├── manual.css       visual da página (cores, fontes, modo escuro)
    └── manual.js        sumário dinâmico, notas em balão, tema
```

## Guia rápido de Markdown usado no manual

```markdown
# Capítulo                      (numerado no PDF e na página)
## Seção
### Subseção
#### Título menor

**negrito**   *itálico*   <https://endereco.com>   <email@usp.br>

Texto com nota de rodapé.[^nota]

[^nota]: Conteúdo da nota (pode ser só um link: <https://...>).

-   item de lista
-   outro item

1.  lista numerada
2.  segundo item

Termo
:   definição (vira uma "ficha" na página e uma lista de descrição no PDF)

| Etapa            | Mestrado | Doutorado |
|:-----------------|:--------:|:---------:|
| Primeira reunião |    6     |     6     |
| Segunda reunião  |    14    |    18     |

: Legenda da tabela (opcional).

Ver o item sobre o [PAE](#subsec:pae){.pag}.
```

Nas tabelas, os `:` na linha de traços definem o alinhamento de cada
coluna (`:---` à esquerda, `:---:` centralizado, `---:` à direita).

A última linha é uma **referência cruzada**: no PDF aparece
"PAE, pág. 21" e na página web vira um link para a seção. O alvo
(`#subsec:pae`) é o identificador escrito entre chaves depois do
título: `## Programa de Aperfeiçoamento de Ensino {#subsec:pae}`.

## Para gerar os manuais

É preciso ter instalados o [pandoc](https://pandoc.org/installing.html)
(versão 2.11 ou mais recente) e o `pdflatex` (TeX Live, MacTeX ou
MiKTeX, com os pacotes em português).

Execute os comandos abaixo na pasta `markdown/` da sua cópia local
deste repositório:

```sh
make            # gera tudo: página web, PDF apostila e livreto
make html       # só a página web
make pdf        # só o PDF apostila
make livreto    # PDF apostila + livreto
make limpar     # apaga a pasta build/ (arquivos intermediários)
```

Os arquivos gerados vão para `docs/novo/`. Depois, faça *commit* e
*push* para que as mudanças tenham efeito na página.

## Para sugerir alterações

### Como um issue
Use a seção de *issues* deste repositório para fazer sugestões.

### Por um pull request
1. Faça um fork deste repositório
2. Faça as alterações em seu fork
3. Envie um *pull request* para este repositório

## Para publicar os manuais no site do PPGE-USP

A página web e os PDFs são servidos diretamente pelo GitHub Pages, a
partir da pasta `docs/`, em
<https://ppge-usp.github.io/ManualPPGENovo/novo/>. Não é preciso fazer
mais nada além de gerar os arquivos e enviá-los ao GitHub.

Para atualizar a versão livreto eletrônico pelo serviço FLIPHTML5,
crie uma conta em https://fliphtml5.com/, faça upload do livreto
(`docs/novo/manual_livreto.pdf`) e copie o link de compartilhamento
para o item de menu do site Orientações > Manual dos Estudantes >
Livreto digital. Para isso é preciso ser administrador do site do
PPGE-USP.
