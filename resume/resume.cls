% The look of every résumé in this folder. Build with LuaLaTeX.
%
% Choices that make the PDF easy for software to read (applicant tracking
% systems, search, screen readers):
%   - one column, no tables, text boxes, icons or page headers
%   - section titles are plain capitals with standard names
%   - who, what, where and when are separate pieces of text on two lines
%   - ligatures and hyphenation are off, so a keyword is never split or merged
%   - the PDF is tagged: headings, lists and links are marked as such
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{resume}[2026/12/30 One-page résumé]
\LoadClass[10pt,a4paper]{article}
\RequirePackage[a4paper,top=11.5mm,bottom=10mm,left=14mm,right=14mm]{geometry}
\RequirePackage{fontspec}
\RequirePackage{xcolor}
\RequirePackage[hidelinks]{hyperref}

\setmainfont{SourceSans3}[
  Extension = .otf, UprightFont = *-Regular, BoldFont = *-Bold,
  ItalicFont = *-RegularIt, BoldItalicFont = *-BoldIt,
  Ligatures = NoCommon, Numbers = Lining]
\definecolor{link}{HTML}{00573A}
\definecolor{rule}{HTML}{9AA3AB}

\pagestyle{empty}
\setlength\parindent{0pt}
\setlength\parskip{0pt}
\setlength\topskip{0pt}
% Spare space goes between sections and entries, so every version fills its page.
\flushbottom
\raggedright
\hyphenpenalty=10000
\exhyphenpenalty=10000
\widowpenalty=0
\clubpenalty=0
\renewcommand\normalsize{\fontsize{10.1}{12.7}\selectfont}
\normalsize

\newcommand\link[2]{\href{#1}{\textcolor{link}{#2}}}
\newcommand\sep{\hspace{.45em}|\hspace{.45em}}

% \heading{name}{role, availability}{place}{contact line}
\newcommand\heading[4]{%
  {\fontsize{23}{25}\selectfont\bfseries #1\par}\vspace{2.5pt}%
  {\fontsize{11.5}{14}\selectfont\textbf{#2}\hfill\normalsize #3\par}\vspace{1.5pt}%
  {#4\par}}

\newif\iffirstentry
\newcommand\sectiontitle{\@startsection{section}{1}{\z@}{8pt plus 5pt}{2pt}{\sectionline}}
% The line under a title is marked as decoration, so screen readers skip it.
\renewcommand\section[1]{\sectiontitle{#1}\firstentrytrue
  \tagmcbegin{artifact=layout}{\color{rule}\hrule height .5pt}\tagmcend\nobreak\vspace{4pt}}
\newcommand\sectionline[1]{\normalfont\fontsize{10.5}{12}\selectfont\bfseries\MakeUppercase{#1}}
\setcounter{secnumdepth}{0}

% \job{organisation}{about it}{dates}{title}{tools}{place}
\newcommand\job[6]{\gap\textbf{#1}\sep #2\hfill #3\par
  \textit{#4}\if\relax\detokenize{#5}\relax\else\sep #5\fi\hfill #6\par}
% \project{name}{tools}{address}
\newcommand\project[3]{\gap\textbf{#1}\sep #2\hfill\link{https://#3}{#3}\par}
\newcommand\skill[2]{\textbf{#1:} #2\par}
% Space between entries, but not right after a section title.
\newcommand\gap{\iffirstentry\firstentryfalse\else\vspace{5.8pt plus 2.5pt}\fi}

\newenvironment{points}{\begin{list}{•}{%
  \setlength\leftmargin{11pt}\setlength\labelwidth{6pt}\setlength\labelsep{5pt}%
  \setlength\topsep{.6pt}\setlength\partopsep{0pt}\setlength\itemsep{.6pt}\setlength\parsep{0pt}%
  \raggedright}}{\end{list}}
% End the page without the blank space LaTeX adds, so the spare space above is shared out.
\AtEndDocument{\par\pagebreak}
