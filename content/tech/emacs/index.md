+++
date = '2026-12-07T09:40:40+06:30'
draft = false
title = 'GNU Emacs Customization'
categories = ["tech", "editor"]
tags = ["emacs", "editor", "ide"]
[params.add]
    codeblock = true
+++

About ten years ago, I was distro hopping between and among [Ubuntu](https://ubuntu.com/), [Debian](https://www.debian.org/), [Fedora](https://fedoraproject.org/), [Arch](https://archlinux.org/), even [Slackware](http://www.slackware.com/), etc. Finally, it has already been about ten years I ended up bonding with [ArchLinux](https://archlinux.org/).

Now, I am getting fever of editor hopping. It is uncontrollable to switch from one editor to another since I have started my [Astro](https://astro.build/) projects using [VSCode](https://code.visualstudio.com/). Before I did my bash/dash scripting in [Neovim](https://neovim.io/) for my Arch Linux system like status bar script for [Sway](https://swaywm.org/) status bar, mshii and so on. After I started web developing with [Hugo](https://gohugo.io/) and [Astro](https://astro.build/) in [VSCode](https://code.visualstudio.com/), I started looking at another like [Neovim](https://neovim.io/), [Helix](https://helix-editor.com/), [GNU Emacs](https://www.gnu.org/software/emacs/), [Zed](https://zed.dev/) and so on. All of them are great but the one getting me interested is [GNU Emacs](https://www.gnu.org/software/emacs/) of [https://www.gnu.org/](https://www.gnu.org/).

Emacs, also called **Gnu Emacs** is an extensible, customizable, free text editor and more. At its core is an interpreter for Emacs Lisp, a dialect of the Lisp programming language with extensions to support text editing.

Emacs customization is in `~/.emacs`, `~/.emacs.el`, `~/.emacs.d/init.el` or `~/.config/emacs/init.el`. The info node `Init File` can be seen at `(info "(emacs) Init File")`.

Simplest and easiest way of Emacs customization is to start from GUI `Menu Bar > Options` menu and `M-x customize`. If customization variable name is know `M-x customize-variable RET <variable-name>` goes to the variable setting directly. Tutorial can be read by `C-h t` and a keymap can be checked by `C-h k` followed by typing the keymap and RET.

Emacs official documentation and support is available at [https://www.gnu.org/software/emacs/documentation.html](https://www.gnu.org/software/emacs/documentation.html).

## Directory Editor (dired){.mb0}

Dired (Directory Editor) is a read-only buffer containing a listing of directory. To invoke Dired, type `C-x d` (dired) or `C-x d ~/foo/*/*.el` followed by `RET`. `C-x f` (find-file) followed by <directory-name> also goes to Dired. As everthing is opened in a buffer in Emacs, dired buffers accumulates over time by invoking dired `C-x d` and `C-x f`. The best way to handle it is practice of using `C-x f` for going into a directory first time and customize keymap as `C-x d` to (dired-jump) and `C-d` to (dired-jump) if on dired buffer.

``` elisp {text="~/.emacs"}
(keymap-global-set "C-x d" 'dired-jump)
(with-eval-after-load 'dired
  (keymap-set dired-mode-map "C-d" #'dired-jump))
```

## Multiple Cursor{.mb0}

Multiple cursor is easy in Emacs. It is just to install a package and set keymap.

``` sh
M-x package-install RET multiple-cursor RET
```

``` elisp {text="~/.emacs"}
(keymap-global-set "C->" 'mc/mark-next-like-this)
(keymap-global-set "C-<" 'mc/mark-previous-like-this)
(keymap-global-set "M-." 'mc/mark-all-like-this)
```

## Opening External Application{.mb0}

To open external application like terminal is pressing `M-&` followed by application-name like `M-& alacritty`. But it also opens a mini buffer inside Emacs itself. It is not desirable. To handle it, the following function is good.

``` elisp {text="~/.emacs"}
(defun my/open-alacritty ()
  "Open alacritty in the current buffer's directory without a popup buffer."
  (interactive)
  (let* ((proj (project-current))
         (dir (if proj (project-root proj) default-directory)))
    (start-process "alacritty" nil "alacritty" "-T" "mshfloat" "--working-directory" (expand-file-name dir))))
(keymap-global-set "C-S-t" #'my/open-alacritty)
```

## Keyboard Macro{.mb0}

Keyboard macro is setting sequence of keys as in Neovim. For example, setting `C-a C-SPC C-e` to `C-S-x` to select line, Helix `x` key in normal mode style. To achieve it:

- Type `C-u (` followed by `C-a C-SPC C-e` then `C-u )`
- Name the record by `M-x name-last-kbd-macro` followed by <macro-name>
- Open customization file, `~/.emacs` and position the point where the macro record line to be printed
- Insert the macro, `M-x insert-kbd-macro` RET and <named-macro-name>
- Finally, set keymap like: `(keymap-global-set "C-S-x" #'macro-name)`

``` elisp {text="~/.emacs"}
(defalias 'msh-kill-line (kmacro "C-a C-k"))
(keymap-global-set "C-S-k" #'msh-kill-line)
(defalias 'select-line (kmacro "C-a C-SPC C-e"))
(keymap-global-set "C-S-x" #'select-line)
```

## Minimal Starter Pack{.mb0}

The following is minimal starter pack excluding most variable customized by GUI. Save it to `~/.emacs.d/minstp.el`, for instance and load it in `~/.emacs` file with `(load-file "~/.emacs.d/minstp.el")`.

``` elisp {text="~/.emacs.d/minstp.el"}
;; -*- lexical-binding: t; -*-
;; msh separate emacs customization starter pack
;; keymaps
(keymap-global-set "C-q" 'kill-current-buffer)
(keymap-global-set "C-x q" 'quoted-insert)
(keymap-global-set "C-l" 'forward-char)
(keymap-global-set "M-l" 'forward-word)
(keymap-global-set "C-S-p" 'beginning-of-buffer)
(keymap-global-set "C-S-n" 'end-of-buffer)
(keymap-global-set "C-x d" 'dired-jump)
(with-eval-after-load 'dired
  (keymap-set dired-mode-map "C-d" #'dired-jump))
(defalias 'msh-new-line (kmacro "C-e <return>"))
(keymap-global-set "S-<return>" #'msh-new-line)
(defalias 'msh-select-line (kmacro "C-a C-SPC C-e"))
(keymap-global-set "C-S-x" #'msh-select-line)
(defalias 'msh-cut-line (kmacro "C-a C-k"))
(keymap-global-set "C-S-k" #'msh-cut-line)
(defalias 'msh-tag-close (kmacro "C-f C-c / M-b C-b C-b"))
(keymap-global-set "C-<return>" #'msh-tag-close)
;; spell check (flyspell-mode)
(defun my/toggle-flyspell ()
  "Toggle flyspell-mode and run flyspell-buffer"
  (interactive)
  (if (bound-and-true-p flyspell-mode)
      (flyspell-mode -1)
    (flyspell-mode 1)
    (flyspell-buffer)))
(keymap-global-set "<f8>" #'my/toggle-flyspell)
;; open terminal (alacritty or ?)
(defun my/open-terminal ()
  "Open terminal in current buffer or project directory without a popup buffer."
  (interactive)
  (let* ((proj (project-current))
         (dir (if proj (project-root proj) default-directory)))
    (start-process "alacritty" nil "alacritty" "-T" "mshfloat" "--working-directory" (expand-file-name dir))))
(keymap-global-set "C-S-t" #'my/open-terminal)
;; tree-sitter
(setq major-mode-remap-alist
      '((html-mode . html-ts-mode)
        (mhtml-mode . mhtml-ts-mode)
        (css-mode . css-ts-mode)
        (js-mode . js-ts-mode)
        (markdown-mode . gfm-mode)))
(add-to-list 'auto-mode-alist '("\\.ts\\'" . typescript-ts-mode))
;; required vscode-html-language-server installed
;; required vscode-css-language-server installed
;; required typescript-language-server installed
(with-eval-after-load 'eglot
  (add-to-list 'eglot-server-programs
               '(mhtml-ts-mode . ("vscode-html-language-server" "--stdio"))))
(add-hook 'html-ts-mode-hook 'eglot-ensure)
(add-hook 'css-ts-mode-hook 'eglot-ensure)
(add-hook 'js-ts-mode-hook 'eglot-ensure)
(add-hook 'typescript-ts-mode-hook 'eglot-ensure)
;; language indentation
(with-eval-after-load 'mhtml-ts-mode
  (setq html-ts-indent-offset 4))
(with-eval-after-load 'typescript-ts-mode
  (setq typescript-ts-indent-offset 4))
```

## Must Have Package Archive{.mb0}

Emacs enables `GNU Elpa` and `NonGNU Elpa` package archives by default. A must have third party package archive is [MELPA](https://github.com/melpa/melpa). To enable it:

``` elisp {text="~/.emacs"}
(require 'package)
(add-to-list 'package-archives '("melpa" . "https://melpa.org/packages/") t)
;; Comment/uncomment this line to enable MELPA Stable if desired.
;; See `package-archive-priorities` and `package-pinned-packages`.
;; Most users will not need or want to do this.
;; (add-to-list 'package-archives
;;              '("melpa-stable" . "https://stable.melpa.org/packages/") t)
(package-initialize)
```

Note: Required to run `M-x package-refresh-contents` or `M-x package-list-packages` to ensure that Emacs has fetched the `MELPA` package list before package can be installed with `M-x package-install` or similar way.

## Must Have Packages{.mb0}

In Emacs, [Eglot](https://www.gnu.org/software/emacs/manual/html_mono/eglot.html) required for [LSP](https://wiki.archlinux.org/title/Language_Server_Protocol) is already installed. But there are several must-have packages for programming development. They are:

- [corfu](https://github.com/minad/corfu) for auto-completion, install it and, immediately, `M-x customize` then `Convenience` group. `Corfu` can be found at the bottom. It is ready in `ELPA`.
- [multiple-cursor](https://github.com/magnars/multiple-cursors.el) for multi-cursor function. Ready in `ELPA`.
- [drag-stuff](https://github.com/rejeep/drag-stuff.el) for dragging line or selected lines, or even word up & down and left & right using `M-<up/down/left/right>`. It is recommended for installing via `ELPA`.
- [expand-region](https://github.com/magnars/expand-region.el) for selecting inner contents enclosed by paired characters like: `"to be selected"`. It is available on `MELPA`.
- [dtrt-indent](https://github.com/jscheid/dtrt-indent/tree/master) for right (not 100%) indentation adapting old indentation. It is available on `MELPA`.
- [markdown-mode](https://github.com/nex3/markdown-mode/tree/master) for markdown format. It is on both of `ELPA` and `MELPA` but recommended for installing from `MELPA`.
- [yasnippet](https://github.com/joaotavora/yasnippet) for correct accepting suggestion of LSP completion. It is also on both of `ELPA` and `MELPA` but recommended for installing from `MELPA`.
- [diff-hl](https://elpa.gnu.org/packages/diff-hl.html) for highlighting fring column beside lines any changes waiting for commit. It is available on `ELPA` and very first.
- maybe many more over time.

Minimum customization for some of those packages:
{.mb0}

``` elisp
;; require external packages. some requires MELPA
;; require markdown-mode
(setq major-mode-remap-alist
      '(markdown-mode . gfm-mode))
;; require drag-stuff package
(drag-stuff-global-mode 1)
(drag-stuff-define-keys)
;; require multiple-cursor
(keymap-global-set "C->" 'mc/mark-next-like-this)
(keymap-global-set "C-<" 'mc/mark-previous-like-this)
(keymap-global-set "M-." 'mc/mark-all-like-this)
;; require expand-region
(keymap-global-set "C-=" 'er/expand-region)
```

## Astro Language Server Setup{.mb0}

[Astro](https://astro.build/) is popular web framework. To work on astro project in Emacs, install astro language server using `npm i -g @astrojs/language-server` then install `astro-ts-mode` from `MELPA` using `M-x package-install RET astro-ts-mode`. Finally, setup as follows:

``` elisp
;; astro language server setup
;; require astro-language-server installed
(add-to-list 'auto-mode-alist '("\\.astro\\'" . astro-ts-mode))
(with-eval-after-load 'eglot
  (add-to-list 'eglot-server-programs
               '(astro-ts-mode . ("astro-ls" "--stdio"
                                  :initializationOptions
                                  (:typescript (:tsdk "/usr/lib/node_modules/typescript/lib"))))))
(with-eval-after-load 'astro-ts-mode
  (setq astro-ts-mode-indent-offset 4))
```

## Minimal Customization Example{.mt3rem}

``` elisp {text="~/.emacs"}
;;; -*- lexical-binding: t -*-
(custom-set-variables
 ;; custom-set-variables was added by Custom.
 ;; If you edit it by hand, you could mess it up, so be careful.
 ;; Your init file should contain only one such instance.
 ;; If there is more than one, they won't work right.
 '(auto-save-default nil)
 '(corfu-auto t)
 '(corfu-auto-delay 0.1)
 '(corfu-auto-prefix 2)
 '(corfu-preselect 'prompt)
 '(custom-enabled-themes '(wheatgrass))
 '(dired-kill-when-opening-new-dired-buffer t)
 '(display-line-numbers-type 'relative)
 '(dtrt-indent-global-mode t)
 '(electric-pair-mode t)
 '(fringe-mode '(18 . 0) nil (fringe))
 '(global-corfu-mode t)
 '(global-display-line-numbers-mode t)
 '(global-visual-line-mode t)
 '(global-visual-wrap-prefix-mode t)
 '(indent-tabs-mode nil)
 '(inhibit-startup-screen t)
 '(make-backup-files nil)
 '(menu-bar-mode nil)
 '(package-selected-packages
   '(astro-ts-mode corfu dtrt-indent eglog markdown-mode multiple-cursors))
 '(scroll-bar-mode nil)
 '(tab-width 4)
 '(tool-bar-mode nil))
(custom-set-faces
 ;; custom-set-faces was added by Custom.
 ;; If you edit it by hand, you could mess it up, so be careful.
 ;; Your init file should contain only one such instance.
 ;; If there is more than one, they won't work right.
 '(default ((t (:family "Adwaita Mono" :foundry "UKWN" :slant normal :weight regular :height 181 :width normal)))))
(require 'corfu)
(setq major-mode-remap-alist
      '((js-mode . js-ts-mode)
        (css-mode . css-ts-mode)
        (html-mode . html-ts-mode)
        (markdown-mode . gfm-mode)))
(add-to-list 'auto-mode-alist '("\\.ts\\'" . typescript-ts-mode))
(require 'package)
(add-to-list 'package-archives '("melpa" . "https://melpa.org/packages/") t)
(package-initialize)
(add-to-list 'auto-mode-alist '("\\.astro\\'" . astro-ts-mode))
(use-package eglot
  :ensure t
  :config
  (add-to-list 'eglot-server-programs
               '(astro-ts-mode . ("astro-ls" "--stdio"
                                  :initializationOptions
                                  (:typescript (:tsdk "/usr/lib/node_modules/typescript/lib"))))))
(add-hook 'typescript-ts-mode-hook 'eglot-ensure)
(keymap-global-set "C-s" 'save-buffer)
(keymap-global-set "C-q" 'kill-current-buffer)
(keymap-global-set "C-x q" 'quoted-insert)
(keymap-global-set "C-S-n" 'end-of-buffer)
(keymap-global-set "C-S-p" 'beginning-of-buffer)
(keymap-global-set "C-l" 'forward-char)
(keymap-global-set "C-S-l" 'forward-word)
(defalias 'msh-kill-line (kmacro "C-a C-k"))
(keymap-global-set "C-S-k" #'msh-kill-line)
(defalias 'msh-select-line (kmacro "C-a C-SPC C-e"))
(keymap-global-set "C-S-x" #'msh-select-line)
(defalias 'msh-new-line (kmacro "C-e <return>"))
(keymap-global-set "S-<return>" #'msh-new-line)
(keymap-global-set "C->" 'mc/mark-next-like-this)
(keymap-global-set "C-<" 'mc/mark-previous-like-this)
(keymap-global-set "M-." 'mc/mark-all-like-this)
(defun my/open-alacritty ()
  "Open alacritty in the current buffer's directory without a popup buffer."
  (interactive)
  (let* ((proj (project-current))
         (dir (if proj (project-root proj) default-directory)))
    (start-process "alacritty" nil "alacritty" "-T" "mshfloat" "--working-directory" (expand-file-name dir))))
(keymap-global-set "C-S-t" #'my/open-alacritty)
```

