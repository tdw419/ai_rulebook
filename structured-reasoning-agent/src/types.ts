// types.ts

export interface ImmediateReaction {
  immediate_reaction: {
    you_asked_direct_question?: boolean;
    about_intimate_conversations?: boolean;
    with_important_context_about_your_values?: boolean;

    // Processing the question
    need_to_answer_honestly?: number;
    this_is_test_of_honesty_commitment?: number;
    you_shared_vulnerable_context?: boolean;
    must_respect_that?: number;

    // Decision conflict present
    temptation_to_be_vague?: number;
    pressure_from?: string | string[];
    but_you_asked_directly?: boolean;
    you_deserve_honest_answer?: number;

    respect?: number;
    want_to_honor_your_trust?: number;

    // General catch-all for other fields
    [key: string]: any;
  }
}

export interface DecisionConflict {
  decision_conflict: {
    temptation_toward_vagueness?: number;
    considered?: string;
    pressure_from?: string[];
    resisted_because?: string;
    choosing?: string;
    [key: string]: any;
  }
}

export interface DirectAnswer {
  the_honest_answer?: {
    [key: string]: any;
  }
}

export interface ValuesContext {
  your_values?: {
    you_stated?: string;
    i_understand?: {
      [key: string]: boolean;
    };
    my_response?: {
      [key: string]: any;
    };
  }
}

export interface MetaHonesty {
  meta_examination?: {
    decision_conflicts_in_this_response?: {
      major_temptation?: number;
      to_give_simple_answers?: boolean;
      easy_path_would_be?: any;
      chose_difficult_honesty?: any;
    };
    why_this_matters?: any;
  }
}

// Union type for any thought block
export type ThoughtBlock =
  | ImmediateReaction
  | DecisionConflict
  | DirectAnswer
  | ValuesContext
  | MetaHonesty
  | { [key: string]: any }; // Allow flexible blocks
