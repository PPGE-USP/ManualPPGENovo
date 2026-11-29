# Manual para Estudantes — versão em Markdown

Esta pasta gera o manual a partir de **Markdown**, em três formatos:

| Saída | Arquivo | Para quê |
|---|---|---|
| Página web | `docs/novo/index.html` | leitura online (GitHub Pages) |
| PDF apostila | `docs/novo/manual.pdf` | leitura e download |
| PDF livreto | `docs/novo/manual_livreto.pdf` | imprimir frente e verso, dobrar e grampear |

Os dois PDFs têm o mesmo layout dos gerados pelo `manual.tex` e
`manual_booklet.tex` da raiz do repositório.

## O que editar

* **`conteudo.md`** — todo o texto do manual (equivale ao `conteudo.tex`).
* **`expediente.yaml`** — capa, ficha técnica (direção, CCP,
  secretaria) e contato (equivale a `ficha_tecnica.tex` + `contato.tex`).

Não é preciso mexer nos templates para atualizar o conteúdo.

### Guia rápido de Markdown usado no manual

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

Ver o item sobre o [PAE](#subsec:pae){.pag}.
```

A última linha é uma **referência cruzada**: no PDF aparece
"PAE, pág. 21" e na página web vira um link para a seção.
O alvo (`#subsec:pae`) é o identificador escrito entre chaves depois
do título: `## Programa de Aperfeiçoamento de Ensino {#subsec:pae}`.

## Como gerar

É preciso ter instalados o [pandoc](https://pandoc.org/installing.html)
(versão 2.11 ou mais recente) e o `pdflatex` (TeX Live, MacTeX ou MiKTeX,
com os pacotes em português).

Dentro desta pasta:

```sh
make            # gera tudo
make html       # só a página
make pdf        # só o PDF apostila
make livreto    # PDF apostila + livreto
make limpar     # apaga a pasta build/ (arquivos intermediários)
```

Depois faça *commit* e *push* da pasta `docs/novo/`. A página fica em
`https://ppge-usp.github.io/ManualPPGE/novo/`.

## Estrutura

```
markdown/
├── conteudo.md          texto do manual
├── expediente.yaml      capa, ficha técnica e contato
├── Makefile             receitas de geração
├── filtros/pagina.lua   referências "pág. N" no PDF
└── templates/
    ├── manual.tex       layout do PDF (baseado em ../manual.tex e ../meta.tex)
    ├── livreto.tex      montagem do livreto (pdfpages)
    ├── manual.html      estrutura da página
    ├── manual.css       visual da página (cores, fontes, modo escuro)
    └── manual.js        sumário dinâmico, notas em balão, tema
```

O logotipo da capa do PDF é o `../logotipo_IB.jpg` da raiz.
