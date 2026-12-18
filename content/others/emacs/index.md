+++
date = '2026-12-09T10:02:08+06:30'
draft = false
title = 'GNU Emacs'
categories = ['others', 'editors']
tags = ['code', 'emacs']
[params.add]
    codeblock = true
+++

လွန်ခဲ့သော ဆယ်နှစ်ဝန်းကျင်က Linux Distro တွေကို တစ်ခုပြီးတစ်ခု ပြောင်းသုံးခဲ့ဖူးသည်။ နောက်ဆုံး Arch Linux ကိုသာ သုံးဖြစ်တော့သည်။ အခုလည်း Web Developing စလုပ်ပြီးနောက်ပိုင်း Text Editor တွေကို တစ်ခုပြီးတစ်ခု ပြောင်းသုံးနေမိသည်။ နောက်တစ်ခု စမ်းချင်သည့်စိတ်ကို မထိန်းနိုင်။ သို့သော် ယခုလို Text Editor တွေ ပြောင်းသုံးနေခြင်းသည်လည်း Emacs မှာ ရပ်တော့မည်ထင်သည်။ [Emacs](https://www.gnu.org/software/emacs/) သည် [Free Software Foundation](https://www.fsf.org/) ၏ GNU Package ဖြစ်သည်။ လိုချင်သလို ပုံသွင်း၍ရသည်။ ချဲ့ထွင်ဖန်တီး၍လည်း ရသည်။ အခမဲ့ဖြစ်သကဲ့သို့ လွတ်လပ်စွာ ကူးယူ ဖြန့်ဝေခြင်း၊ သင်ယူခြင်း၊ ပြုပြင်ပြောင်းလဲခြင်းနှင့် ပိုမိုကောင်းမွန်အောင် လုပ်နိုင်ခြင်းတို့ကိုလည်း ခွင့်ပြုသည်။ [What is free Software?](https://www.gnu.org/philosophy/free-sw.html)

Emacs ကိုအသုံးပြုရန် သိရမည့် အခြေခံအကျဆုံး keymap များမှာ -

- Exit Emacs - `C-x C-c`
- Find file - `C-x C-f`
- Dired (directory editor) - `C-x d`
- Save buffer - `C-x C-s`
- Kill buffer - `C-x k RET`
- Switch to buffer - `C-x b`
- List buffers - `C-x C-b`
- Abort anything - `C-g`
- Moving point (horizonal) - `C-f` & `C-b` by character and `M-f` & `M-b` by word
- Moving point (verticle) - `C-n` & `C-p` by line
- Beginning and End of buffer - `M-<` & `M->`

၎င်းတို့မှာ အလွန်နည်းသော အနည်းငယ်မျှသာ ဖြစ်သည်။ Emacs တွင် မည်သည့်အရာကိုမဆို Keymap များဖြင့် အလုပ်လုပ်၍ရသည်။ Emacs ကို customization ပြုလုပ်ရန်အတွက်မူ `~/.emacs`, `~/.emacs.el`, `~/.emacs.d/init.el` or `~/.config/emacs/init.el` (၎င်းတို့အနက် တစ်ခုကိုသာ သုံးရန်) စတဲ့ configuration ဖိုင်တွင် ရေးသွင်းရမည့် အရာများကိုသာ ဖော်ပြကြလေ့ရှိသည်။ သို့သော် ကိုယ်တွေ့ အတွေ့အကြုံအရ Emacs ၏ Menu Bar > Options အောက်တွင်ရှိသော ရွေးချယ်ခွင့်များနှင့် `M-x customize` ဖြင့်တွေ့နိုင်သော customization setting များကို ချိန်ညှိခြင်းဖြင့် စတင်ခြင်းက ပို၍ လွယ်ကူရိုးရှင်းသည်။ တစ်စိတ်တစ်ပိုင်း သို့မဟုတ် အပြည့်အစုံသိသော option variable များကိုလည်း `M-x customize-variable` ဖြင့် တိုက်ရိုက်ရောက်နိုင်သည်။ ဥပမာ `M-x customize-variable` ထို့နောက် `menu-bar-mode` ကိုရိုက်ပြီး Emacs ၏ Menu Bar ကို ဖျောက်နိုင် ဖော်နိုင်သည်။

### Treesitter{.mb0}

Treesitter သည် syntax highlighting နှင့် indentation တို့ကဲ့သို့ programming language များအတွက် လိုအပ်သော အရာများကို ဖြည့်ဆည်းပေးသည်။ "Tree-sitter is a parser generator tool and an incremental parsing library." ဟု [official website](https://tree-sitter.github.io/tree-sitter/) က ဖော်ပြသည်။ Treesitter သည် Emacs တွင် built-in ပါဝင်သည်။ သက်ဆိုင်ရာ language file ကိုဖွင့်ပြီး `M-x treesit-install-language-grammer` ထို့နောက် programming language အမည် (ဥပမာ - typescript) ကို ရိုက်၍ treesitter language grammer ကို ထည့်သွင်းနိုင်သည်။ ထို့နောက် language mode ကို language treesitter mode ဖြင့် အောက်ပါအတိုင်း ပြောင်းလဲနိုင်သည်။

``` elisp {text="~/.emacs"}
(setq major-mode-remap-alist
      '((js-mode . js-ts-mode)
        (css-mode . css-ts-mode)
        (html-mode . html-ts-mode)
        (mhtml-mode . mhtml-ts-mode)
        (markdown-mode . gfm-mode)))
```

အထက်ပါ customization ကို `M-x customize` ထို့နောက် `Files > Find File` အုပ်စုအောက်ရှိ `major-mode-remap-alist` တွင်လည်း ထည့်သွင်းနိုင်သည်။ ထိုသို့ထည့်သွင်းရာတွင် Corfu ၏ completion suggestion များကိုတော့ ရတော့မည်မဟုတ်။ typescript ကဲ့သို့ typescript-mode မရှိလျှင် file extension ကို အခြေခံ၍ အောက်ပါအတိုင်း ပြောင်းလဲနိုင်သည်။

``` elisp {text="~/.emacs"}
(add-to-list 'auto-mode-alist '("\\.ts\\'" . typescript-ts-mode))
(add-to-list 'auto-mode-alist '("\\.astro\\'" . astro-ts-mode))
```

### Mode{.mb0}

Emacs တွင် major mode နှင့် minor mode ဟူ၍ ရှိသည်။ current buffer ၏ major mode ကို စစ်ဆေးကြည့်ရှုရန်အတွက် `C-h m` သို့မဟုတ် `C-h v major-mode` သို့မဟုတ် mode line (Emacs window ၏ အောက်ခြေတွင်ရှိသော ဘားတန်း) ပေါ်တွင် ကြည့်နိုင်သည်။ major mode နှင့် minor mode များကို ကွင်းစ ကွင်းပိတ် အတွင်း ဖော်ပြသည်။ ရှိသော major mode အားလုံးကို ကြည့်ရှုရန် -

- `C-h v auto-mode-alist` → file extensions နှင့် patterns တို့အပေါ်အခြေခံသော major mode များကိုပြပေးခြင်းဖြစ်သည်။ major mode များကိုသာ ရှာရန်အတွက် အယုံကြည်ရဆုံးနည်းလမ်းဖြစ်သည်။
- `C-h a -mode$` → (apropos-command) -mode ဖြင့်ဆုံးသော command အားလုံးကို ရှာဖွေဖော်ပြပေးခြင်းဖြစ်သည်။ major mode များအပြင် minor mode များကိုလည်း ရှာ၍ရနိုင်သည်။ ထို့အပြင် `C-h a -ts-mode$` ဖြင့် tree-sitter mode များကို ရှာတွေ့နိုင်သည်။
- `M-x *-mode <TAB>` →  tab-completion ကို အသုံးပြု၍ ဖြစ်နိုင်သော command များကို ရှာခြင်းဖြစ်သည်။ အထက်ပါနည်းနှင့် ရလာဒ်ဆင်တူသည်။ ဤနည်းတွင် `*-mode$` ဟု အဆုံးတွင် `$` ထည့်၍မရသည်ကို သတိပြုပါ။ ပြန်ထွက်ရန် `C-g` ကိုနှိပ်ပါ။

### Eglot (LSP){.mb0}

Programming language များအတွက် LSP ထည့်သွင်းရန် အရန်သင့်ထည့်သွင်းထားပြီးဖြစ်သော [Eglot](https://www.gnu.org/software/emacs/manual/html_mono/eglot.html) ကို အသုံးပြုနိုင်သည်။ သက်ဆိုင်ရာ language server ကို npm အသုံးပြု ထည့်သွင်းပြီးနောက် အောက်ပါဥပမာအတိုင်း တပ်ဆင်နိုင်သည်။

``` elisp {text="~/.emacs"}
(with-eval-after-load 'eglot
  (add-to-list 'eglot-server-programs
               '(mhtml-ts-mode . ("vscode-html-language-server" "--stdio"))))
```

သက်ဆိုင်ရာဖိုင်ကိုဖွင့်လိုက်သည်နှင့် `eglot` ကို အလိုအလျောက် ချိတ်ဆက်ရန်အတွက် `add-hook` ကို အောက်ပါအတိုင်း အသုံးပြုနိုင်သည်။

``` elisp {text="~/.emacs"}
 (add-hook 'mhtml-ts-mode-hook 'eglot-ensure)
```

### MELPA {.mb0}

Emacs သည် ဗားရှင်း 28 မှစ၍ package archive များဖြစ်ကြသော GNU Elpa နှင့် NonGnu Elpa နှစ်ခုကို ထည့်သွင်းထားသည်။ ၎င်းတို့အပြင် `astro-ts-mode` ကဲ့သို့သော အသုံးများသည့်အရာများ ထည့်သွင်းနိုင်ရန်အတွက် အနည်းဆုံး Melpa ကိုလည်း ထည့်သွင်းသင့်သည်။ "MELPA is a growing collection of package.el-compatible Emacs Lisp packages built automatically on our server from the upstream source code using simple recipes." ဟု [official github repo](https://github.com/melpa/melpa) တွင် ဖော်ပြသည်။ Melpa ကိုအောက်ပါအတိုင်း ထည့်သွင်းနိုင်သည်။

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

ထို့နောက် `M-x package-refresh-contents` ပြုလုပ်ပြီး `M-x package-list-packages` တွင် Melpa packages ကိုတွေ့ရမည်ဖြစ်သည်။ ထို့ပြင် `M-x package-install` ဖြင့်လည်း melpa package တစ်ခုခုကို ထည့်သွင်းနိုင်ပြီ ဖြစ်သည်။ ဥပမာ `M-x package-install` ထို့နောက် `astro-ts-mode`.

### Auto Pairing{.mb0}

အဖွင့်အပိတ် နှစ်ခုတွဲ ရိုက်လေ့ရှိသော ကွင်းစကွင်းပိတ် (())၊ quotes ("")၊ literal meaning ('') စသည်တို့ကို ပထမတစ်ခုရိုက်လိုက်ရုံဖြင့် စုံတွဲအပိတ်တစ်ခု အလိုအလျောက်ရိုက်ပေးသည်ကို autopairing ဟုခေါ်သည်။ `M-x customize` ထို့နောက် `Electricity` group အောက်ရှိ `electric-pair-mode` ကို enable လုပ်ရန်သာလိုသည်။

### Input Methoths{.mb0}

အင်္ဂလိပ်မဟုတ်သော စာများရိုက်ရန် operating system တွင် configure လုပ်ထားသော keyboard layout toggle ကို သုံးခြင်းထက် Emacs ၏ input method ကို သုံးရသည်။ ထိုမှာသာ English keyboard မဟုတ်သော အခြေအနေတွင်လည်း keymap များကို နှိပ်၍ရမည်ဖြစ်သည်။ `C-\` ကိုနှိပ်၍ အလိုရှိသော input method ကို ထည့်သွင်းနိုင်သည်။ ဥပမာ `C-\` ထို့နောက် `burmese` တို့ကို နှိပ်၍ မြန်မာစာရယူနိုင်သည်။ ထို့နောက် အင်္ဂလိပ်-မြန်မာ ပြောင်းရန်အတွက် `C-\` ကိုနှိပ်ရန်သာ လိုတော့သည်။ input method များကို `M-x list-input-methods` ဖြင့်ရှာဖွေနိုင်သည်။ 

input method ထည့်သွင်းရန်အတွက် `C-\` ထို့နောက် `burmese` ကိုနှိပ်ခြင်းမှာ ယာယီသာဖြစ်သည်။ Emacs ကိုပိတ်လိုက်လျှင် နောက်တစ်ကြိမ်အတွက် နောက်တစ်ခါပြန်လုပ်ရမည်ဖြစ်သည်။ ၎င်းကို permanent ဖြစ်စေရန် `M-x customize` တွင် `input-method` ဟုရိုက်ရှာပြီး `Default Input Method` တွင် `burmese` ကိုထည့်ရသည်။ `C-x RET C-\ RET` ထို့နောက် input method name ဥပမာ `burmese` တို့ကို ရိုက်ထည့်၍လည်း ထည့်သွင်းနိုင်သည်။

ဤနေရာတွင် သတိပြုရမည့် တစ်ချက်ရှိသည်။ `M-x list-input-methods` တွင်ရှာလျှင် `burmese-visual` နှင့် `burmese` နှစ်မျိုးတွေ့ရသည်။ `burmese-visual` သည် စကားလုံးများကို မြင်ရသည့်အတိုင်း ရိုက်နိုင်သော စနစ်ဖြစ်သည်။ ဥပမာ **သဝေထိုး + ဗျည်း** ကို ၎င်းအစဥ်အတိုင်း ရိုက်၍ရပြီး `burmese` ကိုသုံးလျှင် **ဗျည်း + သဝေထိုး** ဟု ရိုက်မှရသည်။

နောက်ထပ်အခက်အခဲတစ်ခုမှာ **၏** ကို ရိုက်မရခြင်းဖြစ်သည်။ **၏** အတွက် \ ကိုရိုက်လျှင် \ သာရသည်။ အကောင်းဆုံးဖြေရှင်းနည်းမှာ **၏** ၏ Unicode နံပါတ် U+104F ကို တိုက်ရိုက် ရိုက်ထည့်လိုက်ခြင်းသာဖြစ်သည်။ Emacs တွင် ယူနီကုတ်နံပါတ် ရိုက်ရန်အတွက် `C-x 8` ထို့နောက် **ယူနီကုတ်နံပါတ်** (U+ မပါ၊ ၎င်းနောက်ရှိနံပါတ်) ကိုရိုက်ရသည်။ ဥပမာ **၏** ထွက်ရန်အတွက် `C-x 8 RET 104f RET` ကို နှိပ်ရသည်။ `RET` သည် `Enter` ဖြစ်သည်။

### Spellcheck (flyspell){.mb0}

Spell checking အတွက် aspell နှင့် အနည်းဆုံး aspell-en (English အတွက်) တို့ကို ကွန်ပျူတာ၏ Operating System တွင် install လုပ်ထားရန်လိုသည်။ ပြီးလျှင် `M-x flyspell-buffer` ဖြင့် current buffer ၏ စာလုံးပေါင်းအားလုံးကို စစ်ဆေးနိုင်သည်။ `M-x flyspell-mode` သည် စာရိုက်နေစဥ်အတွင်း စာလုံးပေါင်း စစ်ဆေးရန် ဖြစ်သည်။ ထိုနှစ်ခုကို တွဲ၍ toggle လုပ်နိုင်ရန်အတွက် အောက်ပါအတိုင်း function တစ်ခုရေးထားခြင်းက အကောင်းဆုံးဖြစ်သည်။

``` elisp
(defun my/toggle-flyspell ()
  "Toggle flyspell-mode and run flyspell-buffer"
  (interactive)
  (if (bound-and-true-p flyspell-mode)
      (flyspell-mode -1)
    (flyspell-mode 1)
    (flyspell-buffer)))
(keymap-global-set "<f8>" #'my/toggle-flyspell)
```

### Tips and Tricks{.mb0}

Language mode နှင့် Language Treesitter Mode (ဥပမာ - mhtml-ts-mode, typescript-ts-mode) များ၏ -hook (ဥပမာ - mhtml-ts-mode-hook နှင့် typescript-ts-mode-hook) များကို corfu auto completion suggestion တွင် မပေါ်လျှင် `M-x load-library` ထို့နောက် Language Mode သို့မဟုတ် Language Treesitter Mode အမည်ကို ရိုက်ထည့်၍ သက်ဆိုင်ရာ library ကို ဆွဲတင်လိုက်မှ -hook ပေါ်လာမည် ဖြစ်သည်။ ဥပမာ `M-x load-library RET typescript-ts-mode` ကိုရိုက်လျှင် corfu auto completion suggestion list တွင် `typescript-ts-mode-hook` ပေါ်လာမည်ဖြစ်သည်။

See also: [GNU Emacs Customization](/tech/emacs)
{.mt3rem}
