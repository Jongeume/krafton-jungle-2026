# 원문 L8–42
from flask import Blueprint, render_template, request, jsonify, g
from pymongo.errors import DuplicateKeyError
from core.db import db
from core.auth import login_required
from core.utils import get_today_date, calc_score

quiz_bp = Blueprint("quiz", __name__)


@quiz_bp.route("/")
@login_required
def today():
    date = get_today_date()
    problem = db.problems.find_one({"date": date})

    # [랜덤 출제] 오늘 날짜에 문제가 아직 없으면 → pool(날짜 미배정)에서 랜덤 1개 뽑아 오늘로 배정
    if problem is None:
        cands = list(db.problems.aggregate([
            {"$match": {"date": {"$exists": False}}},   # 아직 안 쓴 문제 pool
            {"$sample": {"size": 1}}                     # 그 중 랜덤 1개
        ]))
        if cands:
            try:
                # 원자적 배정: 아직 date가 없을 때만 오늘 날짜 찍음 (동시접속 레이스 방지)
                db.problems.update_one(
                    {"_id": cands[0]["_id"], "date": {"$exists": False}},
                    {"$set": {"date": date}}
                )
            except DuplicateKeyError:
                pass   # 다른 요청이 먼저 오늘 문제를 배정함 → 아래서 그걸 읽음
            problem = db.problems.find_one({"date": date})

    # pool까지 소진돼 문제가 하나도 없으면 → 빈 상태로 안내
    if problem is None:
        return render_template("quiz/today.html", date=date, problem=None, solve=None)

# 원문 L44
    solve = db.solves.find_one({"user_id": g.user_id, "date": date})

# 원문 L56–58
@quiz_bp.route("/hint", methods=["POST"])
@login_required
def hint():

# 원문 L63–66
    if solve["hints_used"] < (len(problem["hints"])):
        idx = solve["hints_used"]
        db.solves.update_one({"user_id": g.user_id, "date": date}, {
                             "$inc": {"hints_used": 1}})

# 원문 L79–81
@quiz_bp.route("/submit", methods=["POST"])
@login_required
def submit():

# 원문 L104–107
        db.solves.update_one({"user_id": g.user_id, "date": date}, {
                             "$set": {"status": "solved"}})
        db.solves.update_one({"user_id": g.user_id, "date": date}, {
                             "$set": {"solved_at": datetime.now(timezone.utc)}})

# 원문 L115–117
        score = calc_score(duration, solve["hints_used"])
        db.solves.update_one({"user_id": g.user_id, "date": date}, {
                             "$set": {"score": score}})

# 원문 L124–125
        db.solves.update_one({"user_id": g.user_id, "date": date}, {
                             "$inc": {"attempts_used": 1}})

# 원문 L146–150
@quiz_bp.route("/archive")
@login_required
def archive():
    problems = list(db.problems.find(
        {"date": {"$lt": get_today_date()}}).sort("date", -1))
