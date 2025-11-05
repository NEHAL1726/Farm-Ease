import type { SVGProps } from 'react';

export function BananaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 13.155c0-2.822 1.543-5.023 5.483-6.438 1.522-.55 3.593-.46 4.417.425.96.96.864 3.14-.52 5.06-1.556 2.157-4.14 4.14-4.14 4.14s-5.24-4.282-5.24-7.325Z" />
      <path d="M12.483 6.717c2.516.43 4.11 2.541 4.37 4.945" />
    </svg>
  );
}
