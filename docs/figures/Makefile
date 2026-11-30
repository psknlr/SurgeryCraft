# The SurgeryCraft flowchart: vector PDF (the master), SVG and a 300-dpi PNG derived
# from it, and the IEEE preview page. Needs TeX Live (TikZ, IEEEtran, helvet), latexmk
# and poppler (pdftocairo, pdftoppm).
LATEXMK ?= latexmk
FIG = surgerycraft-flowchart

all: $(FIG).pdf $(FIG).svg $(FIG).png $(FIG)-ieee.pdf

$(FIG).pdf: $(FIG).tex $(FIG).tikz
	$(LATEXMK) -pdf -interaction=nonstopmode -halt-on-error $(FIG).tex

$(FIG).svg: $(FIG).pdf
	pdftocairo -svg $< $@

$(FIG).png: $(FIG).pdf
	pdftoppm -png -r 300 -singlefile $< $(FIG)

$(FIG)-ieee.pdf: $(FIG)-ieee.tex $(FIG).tikz
	$(LATEXMK) -pdf -interaction=nonstopmode -halt-on-error $(FIG)-ieee.tex

clean:
	$(LATEXMK) -c $(FIG).tex $(FIG)-ieee.tex

.PHONY: all clean
