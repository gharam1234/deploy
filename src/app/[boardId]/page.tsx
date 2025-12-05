"use client";
import { useParams } from "next/navigation";
export default function BoardDetailPage() {
  const params = useParams();
  return (
    <>
      <div>게시글 상세페이지입니다.</div>
      <div>게시글 아이디 : {params.boardId}</div>
    </>
  );
}
