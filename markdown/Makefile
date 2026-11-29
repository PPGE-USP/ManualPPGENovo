# Gera o Manual para Estudantes do PPGE-USP a partir do Markdown.
#
#   make          gera tudo: página HTML, PDF (apostila) e livreto
#   make html     só a página HTML
#   make pdf      só o PDF em formato apostila
#   make livreto  PDF + livreto para impressão
#   make limpar   apaga os arquivos intermediários (pasta build/)
#
# Requisitos: pandoc (>= 2.11) e pdflatex (TeX Live ou MiKTeX).

# Pasta publicada pelo GitHub Pages
SAIDA   := ../docs/novo
BUILD   := build

ANO        := $(shell date +%Y)
ATUALIZADO := $(shell date +%d/%m/%Y)

FONTES  := conteudo.md expediente.yaml filtros/pagina.lua
PANDOC  := pandoc conteudo.md --metadata-file=expediente.yaml \
           --lua-filter=filtros/pagina.lua -V ano=$(ANO)
LATEX   := pdflatex -interaction=nonstopmode -halt-on-error

.PHONY: all html pdf livreto limpar

all: html pdf livreto

html: $(SAIDA)/index.html $(SAIDA)/manual.css $(SAIDA)/manual.js
pdf: $(SAIDA)/manual.pdf
livreto: $(SAIDA)/manual_livreto.pdf

# ---------- HTML ----------
$(SAIDA)/index.html: $(FONTES) templates/manual.html | $(SAIDA)
	$(PANDOC) --to=html5 --standalone --section-divs \
	  --toc --toc-depth=2 \
	  --template=templates/manual.html \
	  -V atualizado=$(ATUALIZADO) \
	  -o $@

$(SAIDA)/%.css $(SAIDA)/%.js: templates/%.css templates/%.js | $(SAIDA)
	cp templates/$*.css templates/$*.js $(SAIDA)/

# ---------- PDF (apostila) ----------
$(BUILD)/manual.tex: $(FONTES) templates/manual.tex | $(BUILD)
	$(PANDOC) --to=latex --top-level-division=chapter \
	  --template=templates/manual.tex \
	  -V logo=../logotipo_IB.jpg \
	  -o $@

# três passagens: sumário e números de página das referências cruzadas
$(BUILD)/manual.pdf: $(BUILD)/manual.tex ../logotipo_IB.jpg
	$(LATEX) -output-directory=$(BUILD) $< > /dev/null
	$(LATEX) -output-directory=$(BUILD) $< > /dev/null
	$(LATEX) -output-directory=$(BUILD) $< | tail -n 2

$(SAIDA)/manual.pdf: $(BUILD)/manual.pdf | $(SAIDA)
	cp $< $@

# ---------- Livreto para impressão ----------
$(BUILD)/livreto.pdf: $(BUILD)/manual.pdf templates/livreto.tex
	cp templates/livreto.tex $(BUILD)/
	cd $(BUILD) && $(LATEX) livreto.tex | tail -n 2

$(SAIDA)/manual_livreto.pdf: $(BUILD)/livreto.pdf | $(SAIDA)
	cp $< $@

# ---------- utilidades ----------
$(SAIDA) $(BUILD):
	mkdir -p $@

limpar:
	rm -rf $(BUILD)
