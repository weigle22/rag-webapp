import os
from langchain_ollama import OllamaEmbeddings, OllamaLLM
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.chains import RetrievalQA

UPLOAD_DIR = "data"
INDEX_DIR = "indexes"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(INDEX_DIR, exist_ok=True)


def build_or_load_vectorstore(pdf_path: str):
    file_id = os.path.splitext(os.path.basename(pdf_path))[0]
    index_path = os.path.join(INDEX_DIR, file_id)

    embeddings = OllamaEmbeddings(model="nomic-embed-text")

    if os.path.exists(index_path):
        vectorstore = FAISS.load_local(
            index_path, embeddings, allow_dangerous_deserialization=True)
    else:
        loader = PyPDFLoader(pdf_path)
        docs = loader.load()
        splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000, chunk_overlap=150)
        chunks = splitter.split_documents(docs)
        vectorstore = FAISS.from_documents(chunks, embeddings)
        vectorstore.save_local(index_path)

    return vectorstore


def ask_question(pdf_filename: str, question: str) -> str:
    pdf_path = os.path.join(UPLOAD_DIR, pdf_filename)
    vectorstore = build_or_load_vectorstore(pdf_path)
    retriever = vectorstore.as_retriever()

    llm = OllamaLLM(model="deepseek-r1")
    qa_chain = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)
    result = qa_chain.invoke(question)

    return result["result"]
