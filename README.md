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

노트는 프로젝트로 복사하지 말고 GitHub에서 읽어 주세요. Tailwind가 프로젝트 안의 문서도 읽어서, 노트에 적힌 클래스의 CSS까지 만듭니다.
