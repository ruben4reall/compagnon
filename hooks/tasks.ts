// Finds out what Claude is doing, to act out the right scene: listing, fixing,
// testing… It reads the tool, the words that describe the command (in English
// or in French) and the current step of the plan.
import type { Task } from './scenes'

type Rule = readonly [task: Task, words: RegExp]

/** Accents and capitals never matter. */
const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ')
    .toLowerCase()

// The word that comes first in the sentence wins: "Commit the fix" saves,
// "Fix the commit hook" repairs.
const WORDS: readonly Rule[] = [
  ['list', /\b(list(e[rsz]?|ing|s)?|enumer\w*|inventor\w*|inventaire|recens\w*|checklist|todos?)\b/],
  ['undo', /\b(undo|revert\w*|annul\w*|roll ?back|reset\w*|restor\w*|restaur\w*|reven(ir|ez|s)|rewind)\b/],
  ['merge', /\b(merg\w*|fusion\w*|rebas\w*|combin\w*|reuni[rts]?|regroup\w*|uni(fy|fier)|integr\w*)\b/],
  ['translate', /\b(translat\w*|tradu\w*|locali[sz]\w*|i18n)\b/],
  ['photo', /\b(screenshots?|captur\w*|photo\w*|film\w*|record\w*|videos?|gifs?)\b/],
  ['phone', /\b(i?phones?|android|simulat(or|eur)s?|ipad|ios)\b/],
  ['wait', /\b(wait\w*|attend\w*|sleep\w*|poll\w*|patient\w*)\b/],
  ['install', /\b(install\w*|set ?up|mettre en place|depend\w*)\b/],
  ['ship', /\b(publish\w*|publi(er|e|ez|cation)|deploy\w*|deploi\w*|releas\w*|ship\w*|push\w*|mettre en ligne|mise en ligne)\b/],
  ['save', /\b(commit\w*|sav(e|es|ing)|sauv\w*|enregistr\w*|back ?up\w*|archiv\w*|noter?|not(ez|es)|memor\w*|stash\w*|ret(iens|enir))\b/],
  ['update', /\b(updat\w*|upgrad\w*|met(s|tre|tez)? a jour|mise a jour|moderni\w*|bump\w*|refresh\w*|rafraich\w*|sync\w*|amelior\w*|improv\w*|optimi\w*|polish\w*|affin\w*)\b/],
  ['download', /\b(download\w*|telecharg\w*|fetch\w*|clon(e|es|er|ing)|pull\w*|recuper\w*)\b/],
  ['send', /\b(send\w*|envo\w*|e?mails?|notif\w*|repl(y|ies)|repond\w*|share|partag\w*)\b/],
  ['secure', /\b(secur\w*|secrets?|passwords?|mots? de passe|permissions?|auth\w*|encrypt\w*|chiffr\w*|certificat\w*|tokens?|vulnerab\w*|prote(ct|g)\w*|scan\w*)\b/],
  ['connect', /\b(connect\w*|ssh|servers?|serveurs?|apis?|network\w*|reseaux?|ports?|ping\w*|requests?|webhooks?|proxy|dns|vpn)\b/],
  ['data', /\b(databases?|bases? de donnees|sql|quer(y|ies|ying)|requetes?|json|csv|schemas?|seeds?|tables?|donnees|data|pars(e|ing|er))\b/],
  ['delegate', /\b(delegat\w*|delegu\w*|agents?|orchestr\w*|parallel\w*|spawn\w*|assign\w*|confi(er|e))\b/],
  ['fix', /\b(fix\w*|repair\w*|debug\w*|corrig\w*|correct\w*|repar\w*|resol\w*|resou\w*|bugs?|patch\w*|depann\w*|retouch\w*|troubleshoot\w*)\b/],
  ['test', /\b(test\w*|verif\w*|check\w*|valid\w*|control\w*|essa[iy]\w*|lint\w*|typecheck\w*|inspect\w*|audit\w*|review\w*|examin\w*)\b/],
  ['clean', /\b(clean\w*|delet\w*|remov\w*|nettoy\w*|supprim\w*|effac\w*|rang(er|e|ez)|retir\w*|purg\w*|prun\w*|tid(y|ying)|menage|enlev\w*|clear\w*|vid(er|e|ez)|stop\w*|kill\w*|arret\w*)\b/],
  ['sort', /\b(sort(s|ed|ing)?|trier|triez?|order\w*|organi[sz]\w*|class(er|e|ez)|reorgan\w*|group\w*|arrang\w*|structur\w*)\b/],
  ['move', /\b(mov(e|es|ing)|deplac\w*|renam\w*|renomm\w*|cop(y|ies|ying|ier|ie|iez)|migr\w*|transf\w*|convert\w*|duplic\w*|dupliqu\w*|import\w*|export\w*|extra\w*)\b/],
  ['measure', /\b(measur\w*|mesur\w*|analy[sz]\w*|compar\w*|count\w*|compt(er|e|ez)|benchmark\w*|profil\w*|evalu\w*|stat(s|istics|istiques)?|charts?|graph\w*|monitor\w*|surveill\w*)\b/],
  ['compute', /\b(comput\w*|calcul\w*|math\w*|estim\w*)\b/],
  ['settings', /\b(config\w*|regl(er|e|ez|ages?)|settings?|parametr\w*|preferences?|options?|tun(e|ing)|ajust\w*|adjust\w*|toggl\w*|enabl\w*|disabl\w*|activ\w*|desactiv\w*)\b/],
  ['design', /\b(design\w*|dessin\w*|styl\w*|maquett\w*|mockups?|logos?|colou?rs?|couleurs?|layout\w*|mise en page|ui|css|icons?|icones?|images?|illustr\w*|anim\w*)\b/],
  ['explain', /\b(explain\w*|expli\w*|document\w*|readme|describ\w*|decri\w*|summar\w*|resum\w*|reports?|rapports?|present\w*|montrer?)\b/],
  ['plan', /\b(plan\w*|prepar\w*|strateg\w*|roadmap|decid\w*|choisi\w*|choos\w*|propos\w*|defin\w*|concev\w*|specs?)\b/],
  ['build', /\b(build\w*|compil\w*|constru\w*|fabri\w*|assembl\w*|bundl\w*|packag\w*|gener\w*|render\w*)\b/],
  ['web', /\b(web|google|online|en ligne|internet|brows\w*|naviga\w*)\b/],
  ['search', /\b(search\w*|find\w*|look (for|up|through)|cherch\w*|trouv\w*|fouill\w*|locat\w*|grep\w*|explor\w*|investig\w*|identif\w*|reper\w*)\b/],
  ['read', /\b(read\w*|open\w*|lire|lis|lisez|relire|relis|ouvr\w*|view\w*|show\w*|affich\w*|print\w*|look\w*|regard\w*|voir|see)\b/],
  ['write', /\b(writ\w*|ecri\w*|reecri\w*|creat\w*|cre(er|e|ez|ation)|add\w*|ajout\w*|implement\w*|cod(e|er|ez|ing)|develop\w*|edit\w*|modif\w*|chang\w*|replac\w*|remplac\w*|refai\w*|draft\w*|redig\w*|adapt\w*|finish\w*|fin(ir|is))\b/],
]

/** The task a sentence talks about: the first one it names. */
export function taskIn(sentence: string): Task | undefined {
  const text = plain(sentence)
  let first: Task | undefined
  let place = Number.POSITIVE_INFINITY

  for (const [task, words] of WORDS) {
    const found = text.search(words)

    if (found !== -1 && found < place) {
      first = task
      place = found
    }
  }

  return first
}

// What a command is for, told by its program.
const PROGRAMS: readonly Rule[] = [
  ['ship', /^(git push|gh (pr create|release)|npm publish|vercel|netlify|fly(ctl)? deploy|kubectl apply)/],
  ['save', /^git (commit|add|stash|tag)/],
  ['merge', /^git (merge|rebase|cherry-pick)/],
  ['undo', /^git (revert|reset|restore|checkout)/],
  ['download', /^(git (clone|pull|fetch)|wget|curl .*-o)/i],
  ['install', /^((npm|pnpm|yarn|bun) (i|ci|add|install)|(pip3?|brew|apt(-get)?|cargo|gem|uv|poetry) (install|add|sync))\b/],
  ['test', /^((npm|pnpm|yarn|bun|npx)( run)? (test|lint|typecheck|check|vitest|jest|eslint|tsc)|pytest|vitest|jest|tsc|eslint|ruff|mypy|(go|cargo|swift) (test|vet|clippy)|xcodebuild .*test)\b/],
  ['build', /^((npm|pnpm|yarn|bun) run build|make|cmake|xcodebuild|gradle|(go|cargo|swift|docker) build)\b/],
  ['phone', /^(xcrun simctl|adb)\b/],
  ['connect', /^(ssh|scp|rsync|curl|ping|dig|nc|netstat|lsof)\b/],
  ['data', /^(psql|sqlite3|mysql|redis-cli|jq)\b/],
  ['clean', /^(rm|rmdir|trash|kill|pkill)\b/],
  ['move', /^(mv|cp|ditto|ln)\b/],
  ['list', /^(ls|tree|du|df|ps)\b/],
  ['search', /^(grep|rg|ag|fd|find|git (grep|log|blame))\b/],
  ['read', /^(cat|head|tail|less|sed -n|git (show|diff|status))\b/],
  ['wait', /^(sleep|wait)\b/],
  ['photo', /^(screencapture|ffmpeg)\b/],
  ['design', /^(sips|magick|convert)\b/],
  ['secure', /^(chmod|chown|openssl|gpg|security)\b/],
  ['sort', /^(sort|uniq)\b/],
  ['measure', /^(wc|time|hyperfine)\b/],
]

const taskOfCommand = (command: string): Task | undefined =>
  command
    .slice(0, 4000)
    .split(/&&|\|\||[;|\n]/)
    .map(part => part.trim())
    .map(part => PROGRAMS.find(([, program]) => program.test(part))?.[0])
    .find(task => task !== undefined)

const TOOLS: readonly Rule[] = [
  ['write', /^(Edit|Write|MultiEdit)$/],
  ['data', /^NotebookEdit$/],
  ['read', /^(Read|Skill)$/],
  ['search', /^(Grep|Glob|ToolSearch)$/],
  ['web', /^Web(Search|Fetch)$|browser|chrome|navigate/i],
  ['delegate', /^(Agent|Task|Workflow|SendMessage)$|start_session/],
  ['plan', /^(TodoWrite|Task(Create|Update)|AskUserQuestion|ExitPlanMode)$|calendar|update_plan/i],
  ['wait', /^(Monitor|ScheduleWakeup|BashOutput|TaskOutput)$/],
  ['phone', /simulator/i],
  ['photo', /screenshot|computer/i],
  ['send', /^SendUserFile$|send_|_draft|reply|forward/],
  ['ship', /publish/],
  ['list', /(^|_)list_/],
  ['search', /search|find/i],
  ['read', /(^|_)(get|read)_/],
  ['write', /create|update|edit/i],
]

export type Call = {
  tool: string
  command?: unknown
  description?: unknown
}

const text = (value: unknown) => (typeof value === 'string' ? value : '')

/** What Claude is doing with this tool, during this step of its plan. */
export function taskOf(call: Call, step = ''): Task {
  if (call.tool === 'Bash') {
    return (
      taskIn(text(call.description)) ??
      taskOfCommand(text(call.command)) ??
      taskIn(step) ??
      'run'
    )
  }

  const task = TOOLS.find(([, names]) => names.test(call.tool))?.[0]

  // An edit says little: the step it belongs to says more.
  return task === 'write' || task === undefined
    ? (taskIn(step) ?? task ?? 'run')
    : task
}
