# Builds the SurgeryCraft paper from the data in data/: the figures, the generated numbers and tables, then the PDF.
# Needs Python 3 with matplotlib, and LuaLaTeX with BibTeX (TeX Live 2023 or later) and the Liberation and
# AR PL SungtiL GB fonts. Regenerating the data itself is a separate step: tools/experiments/run.sh (README.md).
PAPER  := surgerycraft-paper
PYTHON ?= python3
LATEX  := lualatex -interaction=nonstopmode -halt-on-error -file-line-error
# Fixed dates inside the PDFs (matplotlib and LuaTeX both honour SOURCE_DATE_EPOCH), so that rebuilding
# unchanged sources changes no file. The default is the date of this version (2026-12-11, UTC).
export SOURCE_DATE_EPOCH ?= 1796947200
export FORCE_SOURCE_DATE := 1

.PHONY: all figures tables fig1 pdf clean

all: pdf

figures:
	$(PYTHON) figures/make_figures.py

# The tables reuse the figures' labels, and Fig. 1 reads tables/numbers.tex.
tables: figures
	$(PYTHON) tables/make_tables.py

fig1: tables
	cd figures && $(LATEX) fig1-overview.tex >/dev/null

pdf: fig1
	$(LATEX) $(PAPER) >/dev/null
	bibtex $(PAPER)
	$(LATEX) $(PAPER) >/dev/null
	$(LATEX) $(PAPER)

clean:
	rm -f $(PAPER).aux $(PAPER).log $(PAPER).out $(PAPER).bbl $(PAPER).blg
	rm -f figures/fig1-overview.aux figures/fig1-overview.log
	rm -rf figures/__pycache__
