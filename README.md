# FESI17 프론트엔드 심화 수업 자료

세션마다 브랜치가 하나씩 있습니다. 수업 중에는 시작 코드를 가져오고, 수업이 끝나면 같은 브랜치에 노트가 올라옵니다.

## 시작 코드 가져오기

내 프로젝트에서 처음 한 번만 연결합니다.

```bash
# 수업 저장소를 lectures라는 이름으로 연결
git remote add lectures https://github.com/GANGYIKIM/fesi17-lectures.git
```

세션마다 필요한 파일을 가져옵니다. **먼저 내 작업을 커밋하세요.** 커밋하지 않은 파일은 덮어써져 사라질 수 있습니다.

```bash
# 수업 저장소에서 S03 파일 받아 오기
git fetch lectures tailwind/s03

# 받아 온 파일을 내 프로젝트에 넣기
git checkout FETCH_HEAD -- src public
```

## Tailwind CSS

| 세션 | 브랜치 | 가져올 폴더 |
|---|---|---|
| S01 환경 세팅 | [`tailwind/s01`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s01) | `.prettierrc .vscode` |
| S02 동작 원리 | [`tailwind/s02`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s02) | `src` |
| S03 기본 유틸리티 | [`tailwind/s03`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s03) | `src public` |
| S04 디자인 토큰과 지시어 | [`tailwind/s04`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s04) | `src` |
| S05 토큰 실습 | [`tailwind/s05`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s05) | `src` |
| S06 재사용 컴포넌트 | [`tailwind/s06`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s06) | `src` |
| S07 재사용 컴포넌트 실습 | [`tailwind/s07`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s07) | `src` |
| S08 반응형 | [`tailwind/s08`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s08) | `src public` |
| S09 상태 | [`tailwind/s09`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s09) | `src` |
| S10 다크모드 | [`tailwind/s10`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s10) | `src public` |
| S11 폰트 | [`tailwind/s11`](https://github.com/GANGYIKIM/fesi17-lectures/tree/tailwind/s11) | `src` |

S06은 S05를 끝내지 못했을 때만 가져옵니다.

## 노트를 내 프로젝트에 함께 두기

노트는 수업이 끝난 뒤 그 세션 브랜치의 `notes` 폴더에 올라옵니다. 실습만 하는 세션처럼 노트가 없는 세션도 있습니다. GitHub에서 읽어도 되고, 내 프로젝트로 가져와도 됩니다.

Tailwind는 프로젝트 안의 문서도 읽어서, 노트에 적힌 클래스의 CSS까지 만듭니다. 가져오기 전에 `src/app/globals.css`에 `@source not` 줄을 추가해 `notes` 폴더를 빼 주세요.

```css
@import "tailwindcss";
@source not "../../notes"; /* notes 폴더는 읽지 않기 */
```

경로는 `globals.css`가 있는 곳을 기준으로 적습니다. 그다음 노트를 가져옵니다.

```bash
# 수업 저장소에서 S02 파일 받아 오기
git fetch lectures tailwind/s02

# 노트만 내 프로젝트에 넣기
git checkout FETCH_HEAD -- notes
```

- 직접 적은 메모도 `notes` 폴더에 두면 함께 빠집니다.
- S06 시작 코드를 가져오면 `globals.css`가 통째로 바뀝니다. 그때는 이 줄을 다시 넣어 주세요.

Tailwind 공식 문서

- [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned): Tailwind가 어떤 파일을 읽는지
- [Ignoring specific paths](https://tailwindcss.com/docs/detecting-classes-in-source-files#ignoring-specific-paths): `@source not`으로 폴더를 빼는 방법
