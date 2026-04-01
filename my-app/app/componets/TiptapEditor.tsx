"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { createLowlight } from "lowlight";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml"; // for HTML

const lowlight = createLowlight();


// register languages
lowlight.register("js", javascript);
lowlight.register("ts", typescript);
lowlight.register("html", xml);

CodeBlockLowlight.configure({
  lowlight,
});

import css from "highlight.js/lib/languages/css";
lowlight.register("css", css);



import {
    Bold,
    Italic,
    List,
    Link as LinkIcon,
    ListOrdered,
    Heading2,
    Heading3,
    Heading4,
    Heading5,
    Heading6,
    Image as ImageIcon,
    Code,
    SquareCode,
} from "lucide-react";

import { useEffect } from "react";

type Props = {
    value: string;
    onChange: (value: string) => void;
};

// 🔥 Upload helper
const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file); // ✅ MUST MATCH API

    const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
    });

    const data = await res.json();

    console.log("UPLOAD RESPONSE:", data); // 🔥 DEBUG

    if (!res.ok) {
        throw new Error(data.message);
    }

    return data.url;
};

export default function TiptapEditor({ value, onChange }: Props) {
    const editor = useEditor({
       extensions: [
  StarterKit.configure({
  codeBlock: false, // ❌ disable default
}),

  Image.configure({
    inline: false,
  }),

  // ✅ Links
  Link.configure({
    openOnClick: true,
  }),

  // ✅ Code block with syntax highlight
  CodeBlockLowlight.configure({
    lowlight,
  }),

  Placeholder.configure({
    placeholder: "Write your blog description...",
  }),
],

        editorProps: {
            handleDrop: (view, event) => {
                const files = event.dataTransfer?.files;
                if (!files || files.length === 0) return false;

                const file = files[0];
                if (!file.type.startsWith("image/")) return false;

                uploadImage(file).then((url) => {
                    const { schema } = view.state;
                    const node = schema.nodes.image.create({ src: url });

                    const transaction = view.state.tr.replaceSelectionWith(node);
                    view.dispatch(transaction);

                    // 🔥 force sync
                    onChange(editor?.getHTML() || "");
                });

                return true;
            },
        },

        content: value,
        immediatelyRender: false,

        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    // sync external value (important for reset)
    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            editor.commands.setContent(value);
        }
    }, [value, editor]);

    if (!editor) return null;

    const buttonClass = (isActive: boolean) =>
        `p-2 rounded-md border ${isActive ? "bg-blue-500 text-white" : "bg-white text-black"
        } hover:bg-gray-200`;

    return (
        <div className="border rounded-lg">
            {/* 🔥 Toolbar */}
            <div className="flex gap-2 p-2 border-b bg-gray-50 flex-wrap">

                {/* Bold */}
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={buttonClass(editor.isActive("bold"))}
                >
                    <Bold size={18} />
                </button>

                {/* Italic */}
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={buttonClass(editor.isActive("italic"))}
                >
                    <Italic size={18} />
                </button>

                {/* Heading */}
                <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
                        H1
                    </button>

                    <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
                            H2
                    </button>

                    <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
                            H3
                    </button>

                    <button onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}>
                            H4
                    </button>

                    <button onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}>
                            H5
                    </button>

                    <button onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()}>
                            H6
                    </button>

                {/* Bullet List */}
                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                    className={buttonClass(editor.isActive("bulletList"))}
                >
                    <List size={18} />
                </button>

                {/* Ordered List */}
                <button
                    type="button"
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                    className={buttonClass(editor.isActive("orderedList"))}
                >
                    <ListOrdered size={18} />
                </button>

                <button
                    type="button"
                    onClick={() => {
                        const url = prompt("Enter URL");
                        if (!url) return;

                        editor.chain().focus().setLink({ href: url }).run();
                    }}
                    className={buttonClass(editor.isActive("link"))}
                    >
                     <LinkIcon size={18} />
                </button>

               <button
  type="button"
  onClick={() => editor.chain().focus().toggleCode().run()}
  className={buttonClass(editor.isActive("code"))}
   title="code"
>
  <Code size={18} />
</button>

<button
  onClick={() =>
    editor.chain().focus().toggleCodeBlock({ language: "html" }).run()
  }
>
  HTML Code
</button>

<button
  onClick={() =>
    editor.chain().focus().toggleCodeBlock({ language: "js" }).run()
  }
>
  JS Code
</button>

<button
  type="button"
   title="Square Code"
  onClick={() => editor.chain().focus().toggleCodeBlock().run()}
  className={buttonClass(editor.isActive("codeBlock"))}
>
  <SquareCode size={18} />
</button>


                {/* 🔥 Image Upload Button */}
                <button
                    type="button"
                    onClick={() => {
                        const input = document.createElement("input");
                        input.type = "file";
                        input.accept = "image/*";

                        input.onchange = async () => {
                            const file = input.files?.[0];
                            if (!file) return;

                            const url = await uploadImage(file);

                            editor.chain().focus().setImage({ src: url }).run();

                            // ✅ VERY IMPORTANT
                            onChange(editor.getHTML());
                        };

                        input.click();
                    }}
                    className="p-2 border rounded-md hover:bg-gray-200"
                >
                    <ImageIcon size={18} />
                </button>
            </div>

            {/* ✍️ Editor */}
            <EditorContent
                editor={editor}
                className="p-3 min-h-[150px] outline-none"
            />
        </div>
    );
}